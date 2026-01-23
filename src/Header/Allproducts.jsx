import React, { useState } from "react";
import productsData from "../Data/data/productsData";
import "./Allproducts.css";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../Cart Page/cartSlice";
import { FaArrowRightLong } from "react-icons/fa6";

function Allproducts() {
  const [products, setProducts] = useState(productsData);
  const [activeButtons, setActiveButtons] = useState({});
  const dispatch = useDispatch();

  // ================= FILTER PRODUCTS =================
  const filterProduct = (category) => {
    if (category === "All") {
      setProducts(productsData);
    } else {
      const filtered = productsData.filter(
        (item) => item.category === category
      );
      setProducts(filtered);
    }
  };

  // ================= ADD TO CART =================
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));

    setActiveButtons((prev) => ({
      ...prev,
      [product.id]: true,
    }));

    setTimeout(() => {
      setActiveButtons((prev) => ({
        ...prev,
        [product.id]: false,
      }));
    }, 2000);
  };

  return (
    <div className="top-product">
      {/* ================= HEADER ================= */}
      <div className="product-headers">
        <h1>Top Products</h1>
      </div>

      {/* ================= FILTER BUTTONS ================= */}
      <div className="product-btn">
        <button onClick={() => filterProduct("All")}>All</button>
        <button onClick={() => filterProduct("Headphones")}>Headphones</button>
        <button onClick={() => filterProduct("Earbuds")}>Earbuds</button>
        <button onClick={() => filterProduct("Earphones")}>Earphones</button>
        <button onClick={() => filterProduct("Neckbands")}>Neckbands</button>
      </div>

      {/* ================= PRODUCTS ================= */}
      <div className="container">
        <div className="row g-4">
          {products.map((data) => (
            <div
              className="col-lg-3 col-md-4 col-sm-6 mb-3"
              key={data.id}
            >
              <div className="card h-100 bg-dark text-white border-white">
                
                {/* ✅ IMAGE → PRODUCT DETAILS */}
                <Link to={`/productdetail/${data.id}`}>
                  {data.images?.[0] && (
                    <img
                      src={data.images[0]}
                      className="card-img-top"
                      alt={data.title}
                    />
                  )}
                </Link>

                <div className="card-body d-flex flex-column">
                  {/* Rating */}
                  <p className="m-0">
                    <span style={{ color: "red" }}>
                      {"★".repeat(Math.min(data.rateCount || 0, 5))}
                    </span>
                  </p>

                  <h5 className="card-title">{data.title}</h5>

                  <p className="card-text border-bottom pb-3">
                    {data.info}
                  </p>

                  <p className="fw-bold text-center">
                    ₹{data.finalPrice}{" "}
                    <del>₹{data.originalPrice}</del>
                  </p>

                  <button
                    className={`btn mt-auto ${
                      activeButtons[data.id]
                        ? "btn-success"
                        : "btn-danger"
                    }`}
                    onClick={() => handleAddToCart(data)}
                  >
                    {activeButtons[data.id] ? "Added" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* ================= BROWSE ALL CARD ================= */}
          <div className="col-lg-3 col-md-4 col-sm-6 mb-3">
            <div className="card h-100 bg-dark text-white border-white d-flex justify-content-center align-items-center">
              <Link to="/product" className="browse-all text-center">
                Browse All <br /> Products
                <FaArrowRightLong className="arrow ms-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Allproducts;
