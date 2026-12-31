import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import Footer from "./components/Footer";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Dashbaord from "./pages/Dashboard";
import OrderHistory from "./pages/OrderHistory";
import ProtectedRoutes from "./config/ProtectedRoutes";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/productDetails/:id" element={<ProductDetails />} />
          
          <Route 
          path="/login" 
          element={<Login />}
           />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoutes>
                <Dashbaord />
              </ProtectedRoutes>
            }
          />
          <Route
            path="/order-history"
            element={
              <ProtectedRoutes>
                <OrderHistory />
              </ProtectedRoutes>
            }
          />
        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
};

export default App;
