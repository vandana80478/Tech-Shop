import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { MdOutlinePerson } from "react-icons/md";
import "./Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar bg-black text-white px-5 fixed-top">
      <div className="container-fluid">
        <a className="navbar-brand text-white">Tech-Shop</a>

        <div className="nav-icons">

          {/* SEARCH */}
          <div className="search-icons">
            {open && (
              <input
                type="text"
                className="search-input"
                placeholder="Search products"
                autoFocus
              />
            )}
            <button className="search-btn" onClick={() => setOpen(!open)}>
              <FaSearch />
            </button>
            {!open && <span className="search-bar">Search</span>}
          </div>

          {/* CART */}
          <div className="cart">
            <AiOutlineShoppingCart />
            <span className="span-cart">Cart</span>
          </div>

          {/* LOGIN */}
          <div className="login">
            <MdOutlinePerson />
            <div className="login-details">
              <h5>Hello!</h5>
              <p>Access account and manage orders</p>
              <button className="btn">Login / Signup</button>
              <div className="line"></div>
              <p>Please Login</p>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
