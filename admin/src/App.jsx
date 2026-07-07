import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AdminAuthProvider } from "./context/AdminAuthContext";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import ManageFood from "./pages/ManageFood";
import AddFood from "./pages/AddFood";
import EditFood from "./pages/EditFood";
import AdminOrders from "./pages/AdminOrders";

function App() {
  return (
    <AdminAuthProvider>
      <BrowserRouter>
        <Toaster position="top-center" toastOptions={{ duration: 2500 }} />
        <Routes>
          <Route path="/login" element={<AdminLogin />} />
          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<Dashboard />} />
            <Route path="/food" element={<ManageFood />} />
            <Route path="/food/add" element={<AddFood />} />
            <Route path="/food/edit/:id" element={<EditFood />} />
            <Route path="/orders" element={<AdminOrders />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AdminAuthProvider>
  );
}

export default App;
