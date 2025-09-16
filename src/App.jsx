import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";

import Home from "./Home";
import Vegitems from "./Vegitems";
import Nonvegitems from "./Nonveg";
import Milkitems from "./Milkitems";
import Chocalateitems from "./ChocalateItems";
import Singup from "./Singup";
import Cart from "./cart";
import Orders from "./Orders";
import Contactus from "./Contactus";
import Aboutus from "./Aboutus";
import Notfound from "./Notfound";

import "./App.css";

function App() {
  const cartItems = useSelector((state) => state.cart.items);
  const cartItemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const [searchQuery, setSearchQuery] = useState("");

  return (
    <BrowserRouter>
      {/* TOP BAR */}
      <div className="topbar">
        <div className="topbar-left">
          <Link to="/" className="logo">
           🌶️ Spicy Hub🔥
          </Link>
        </div>

        <div className="topbar-middle">
          <input
            type="text"
            placeholder=" 🔎 Search items..."
            className="search-box"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="topbar-right">
          <Link to="/cart" className="link-btn">
           🛒 Cart ({cartItemCount})
          </Link>
          <Link to="/singup" className="link-btn">
           🔑 Signup
          </Link>
        </div>
      </div>

      {/* SECOND NAVBAR (CATEGORY LINKS) */}
      <nav className="bottombar">
        <Link to="/" className="nav-link">
          🏠Home
        </Link>
        <Link to="/vegitems" className="nav-link">
          🥗Vegitems
        </Link>
        <Link to="/nonvegitems" className="nav-link">
          🍗Nonvegitems
        </Link>
        <Link to="/milkitems" className="nav-link">
          🥛Milkitems
        </Link>
        <Link to="/chocalateitems" className="nav-link">
          🍫Chocalateitems
        </Link>
        <Link to="/orders" className="nav-link">
          📝Orders
        </Link>
        <Link to="/contactus" className="nav-link">
          ☎️Contact Us
        </Link>
        <Link to="/aboutus" className="nav-link">
          ℹ️About Us
        </Link>
      </nav>

      {/* PAGE CONTENT */}
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home searchQuery={searchQuery} />} />
          <Route
            path="/vegitems"
            element={<Vegitems searchQuery={searchQuery} />}
          />
          <Route
            path="/nonvegitems"
            element={<Nonvegitems searchQuery={searchQuery} />}
          />
          <Route
            path="/milkitems"
            element={<Milkitems searchQuery={searchQuery} />}
          />
          <Route
            path="/chocalateitems"
            element={<Chocalateitems searchQuery={searchQuery} />}
          />
          <Route path="/singup" element={<Singup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/contactus" element={<Contactus />} />
          <Route path="/aboutus" element={<Aboutus />} />
          <Route path="/*" element={<Notfound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
