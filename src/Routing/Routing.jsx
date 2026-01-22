import React from "react";
import { Routes, Route } from "react-router-dom";
import Allproducts from "../Header/Allproducts";
import Productdetails from "../Product-detail/Productdetails";
import Navbar from "../Header/Navbar";
import Advantages from "../Header/Advantages";
import Slider from "../Sliders/Slider";
import Cart from "../Cart Page/Cart";

const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={< > <Allproducts/></>} />
      <Route path="/productdetail/:id" element={<Productdetails />} />
      <Route path="cart" element={<Cart />} />


    </Routes>
  );
};

export default Routing;
