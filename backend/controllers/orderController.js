const crypto = require("crypto");
const Order = require("../models/Order");
const Food = require("../models/Food");

const DELIVERY_FEE = 40;

// POST /api/orders
// body: { items: [{foodId, quantity}], deliveryAddress, razorpay_order_id, razorpay_payment_id, razorpay_signature }
const placeOrder = async (req, res) => {
  try {
    const { items, deliveryAddress, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }
    if (!deliveryAddress || !deliveryAddress.street || !deliveryAddress.city || !deliveryAddress.pincode || !deliveryAddress.phone) {
      return res.status(400).json({ message: "Complete delivery address is required" });
    }
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: "Payment details are required" });
    }

    // Verify payment signature again server-side before trusting the order
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return res.status(400).json({ message: "Payment verification failed" });
    }

    // Rebuild order items from DB (never trust client-sent prices)
    let itemsTotal = 0;
    const orderItems = [];

    for (const item of items) {
      const food = await Food.findById(item.foodId);
      if (!food) {
        return res.status(404).json({ message: `Food item not found: ${item.foodId}` });
      }
      if (!food.isAvailable) {
        return res.status(400).json({ message: `${food.name} is currently unavailable` });
      }
      const quantity = Math.max(1, Number(item.quantity) || 1);
      itemsTotal += food.price * quantity;

      orderItems.push({
        food: food._id,
        name: food.name,
        price: food.price,
        quantity,
      });
    }

    const totalAmount = itemsTotal + DELIVERY_FEE;

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      deliveryAddress,
      itemsTotal,
      deliveryFee: DELIVERY_FEE,
      totalAmount,
      paymentStatus: "paid",
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      orderStatus: "placed",
    });

    res.status(201).json({ order });
  } catch (error) {
    res.status(500).json({ message: "Failed to place order", error: error.message });
  }
};

// GET /api/orders/my - logged in user's orders
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders", error: error.message });
  }
};

// GET /api/orders/:id - single order (must belong to user, or admin)
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const isOwner = order.user.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to view this order" });
    }

    res.json({ order });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch order", error: error.message });
  }
};

// GET /api/orders (admin only) - all orders
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders", error: error.message });
  }
};

// PUT /api/orders/:id/status (admin only)
const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;
    const validStatuses = ["placed", "preparing", "out_for_delivery", "delivered", "cancelled"];

    if (!validStatuses.includes(orderStatus)) {
      return res.status(400).json({ message: "Invalid order status" });
    }

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.orderStatus = orderStatus;
    await order.save();

    res.json({ order });
  } catch (error) {
    res.status(500).json({ message: "Failed to update order status", error: error.message });
  }
};

module.exports = { placeOrder, getMyOrders, getOrderById, getAllOrders, updateOrderStatus };
