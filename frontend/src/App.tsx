import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { Provider } from "react-redux";
import { store } from "./store";
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";
import { AboutUs } from "./pages/AboutUs";
import { ProductDetails } from "./pages/ProductDetails";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";
import { Profile } from "./pages/Profile";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { IconPreloader } from "./components/IconPreloader";
import { useState } from "react";
import { Mobiles } from "./pages/Mobiles";

function App() {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <Provider store={store}>
      {showPreloader && <IconPreloader onLoadingComplete={() => setShowPreloader(false)} />}
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/mobiles" element={<Mobiles />} />
          <Route path="/electronics" element={<Mobiles />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </Router>
      <Toaster position="bottom-right" closeButton richColors theme="light" />
    </Provider>
  );
}

export default App;
