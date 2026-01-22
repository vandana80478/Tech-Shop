// import React, { useState } from 'react'
// import productsData from '../Data/data/productsData'
// import { useParams } from "react-router-dom";
// import "./Productdetails.css"


// const Productdetails = () => {
// const [prod, setProd]=useState(productsData)

// const {id} = useParams();

// const product = productsData.find(
//   (item) => item.id === Number(id)
// )
// if(!product){
//   return <h2>Product not found</h2>
// }

//   return (
//     <div className='product-details'>

//       {/* Product title */}
//       <h2>{product.title}</h2>

//       {/* product info */}
//       <p>{product.info}</p>

//     {/* product image */}
//       <img 
//       src={product.images[0]} 
//       alt={product.title}
//       width="300"/>

//       <p className='ratings'>★★★★★: {product.ratings} Ratings</p>

//       {/* Product pricing */}
//       <h3>₹ {product.finalPrice} </h3>
//       <del>₹{product.originalPrice}</del>

//       {/* extra details */}
//       <p>Brand : {product.brand}</p>
//       <p>Category:{product.category}</p>

//     </div>
//   )
// }

// export default Productdetails

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import productsData from "../Data/data/productsData";
import reviewsData from "../Data/data/reviewsData";
import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { addToCart } from "../Cart Page/cartSlice";
import { useNavigate } from "react-router-dom";
import "./Productdetails.css";

const Productdetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch()
  const navigate = useNavigate(); 

  const product = productsData.find(
    (item) => item.id === parseInt(id)
  );

  const [mainImage, setMainImage] = useState(
    product ? product.images[0] : ""
  );

  const [activeTab, setActiveTab] = useState("spec");

  if (!product) return <h2>Product not found</h2>;
  
  const add = ( item) => {
      dispatch(addToCart( item))
      navigate("/cart");
    }
  return (
    <div>
      {/* ================= PRODUCT IMAGES & INFO ================= */}
      <div className="product-images-page">
        {/* Thumbnails */}
        <div className="thumbnails">
          {product.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Thumbnail ${index + 1}`}
              style={{
                border:
                  mainImage === img
                    ? "2px solid white"
                    : "1px solid gray",
              }}
              onClick={() => setMainImage(img)}
            />
          ))}
        </div>

        {/* Main Image */}
        <div className="single-img">
          <img src={mainImage} alt="Selected" />
        </div>

        {/* Product Info */}
        <div className="product-information">
          <h1>{product.title}</h1>
          <p>{product.info}</p>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ color: "red", fontSize: "24px" }}>★★★★★</div>
            | {product.ratings} ratings
          </div>

          <div className="line"></div>

          <div className="price">
            <h2>₹{product.finalPrice}</h2>
            <h3>₹{product.originalPrice}</h3>
          </div>

          <div className="price-saved">
            <h5>
              You save: ₹{product.originalPrice - product.finalPrice} (
              {Math.round(
                ((product.originalPrice - product.finalPrice) /
                  product.originalPrice) *
                  100
              )}
              %)
              <h6>(inclusive of all taxes)</h6>
            </h5>
            <button>✓ In Stock</button>
          </div>

          <div className="line"></div>

          <h4 className="offer-heading">Offers and Discounts</h4>
          <div className="offers">
            <button className="btn2">No Cost EMI on Credit Card</button>
            <button className="btn2">Pay Later & Avail Cashback</button>
          </div>

          <div className="line"></div>

        
          <button className="add-to-cart" 
          onClick={()=>add( product)}>Add to Cart</button>
         
        </div>
      </div>

      {/* ================= TABS ================= */}
      <div className="reviews">
        <button onClick={() => setActiveTab("spec")}>
          Specifications
        </button>
        <button onClick={() => setActiveTab("overview")}>
          Overview
        </button>
        <button onClick={() => setActiveTab("reviews")}>
          Reviews
        </button>
      </div>

      {/* ================= TAB CONTENT ================= */}

      {/* Specification */}
      {activeTab === "spec" && (
        <div className="specif">
          <h6> <pre>Brand:                 {product.brand}</pre></h6>
          <h6><pre>Model:                  {product.title}</pre></h6>
          <h6><pre>Generic Name:           {product.category}</pre></h6>
          <h6><pre>HeadPhone Type:         {product.type}</pre></h6>
          <h6><pre>Connectivity:           {product.connectivity}</pre></h6>
          <h6><pre>MicroPhone:              Yes</pre></h6>
        </div>
      )}

      {/* Overview */}
      {activeTab === "overview" && (
        <div className="OverView">
          <p>
            The {product.title} on-ear wireless headphone provides
            fabulous sound quality
          </p>
          <ul>
            <li>Sound tuned to perfection</li>
            <li>Comfortable to wear</li>
            <li>Long hours playback time</li>
          </ul>
          <p>
            Buy the {product.info} which offers you a fabulous
            music experience with awesome sound quality  which offers you a fabulous
            music experience with awesome sound quality. which offers you a fabulous
            music experience with awesome sound quality. which offers you a fabulous
            music experience with awesome sound quality. which offers you a fabulous
            music experience with awesome sound quality..
          </p>
        </div>
      )}

      {/* Reviews */}
      {activeTab === "reviews" && (
        <div className="review">
          {reviewsData.map((item, index) => (
            <div key={index} className="review-box">
              <div className="user-icon"><FaUserCircle /></div>
              <div className="user-name"><h6>{item.name}</h6>
               <div style={{ color: "red", fontSize: "24px" }}>★★★★★ |<span className="user-date">{item.date}</span></div>
              <p>{item.review}</p></div>
              
            </div>
            
          ))}
        </div>
      )}
      
    </div>
  );
};

export default Productdetails;