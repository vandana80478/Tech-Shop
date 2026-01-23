import React from "react";
import { Routes, Route } from "react-router-dom";
import Allproducts from "../Header/Allproducts";
import Productdetails from "../Product-detail/Productdetails";
import Navbar from "../Header/Navbar";
import Advantages from "../Header/Advantages";
import Slider from "../Sliders/Slider";
import Cart from "../Cart Page/Cart";
import Topproducts from "../Header/Topproducts"

const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={< ><Slider/> <Allproducts/></>} />
       <Route path="/product" element={<Topproducts />} />

        {/* Product details (image click) */}
        <Route path="/productdetail/:id" element={<Productdetails />} />

        {/* Advantages page */}
        <Route path="/advantages" element={<Advantages />} />

        {/* Cart */}
        <Route path="/cart" element={<Cart />} />

    </Routes>
  );
};

export default Routing;
