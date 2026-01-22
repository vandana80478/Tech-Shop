import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

import image1 from "../assets/image-1.png";
import image2 from "../assets/image-2.png";
import image3 from "../assets/image-3.png";
import image4 from "../assets/image4.png";
import image5 from "../assets/image5.png";
import image6 from "../assets/image6.png";
import image7 from "../assets/image7.png";
import image8 from "../assets/image8.png";

import "./slider.css";

function Slider() {
  return (
    <div style={{ width: "100%" }}>

      {/* ================= HERO SLIDER ================= */}
      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        loop
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
      >
        <SwiperSlide>
          <div className="first-slide">
            <div className="slide-content">
              <p className="brand">JBL Live 660NC</p>
              <h1>
                Keep The Noise Out, <br />
                Or In. You Choose.
              </h1>
              <div className="price-list">
                <span className="price">₹9,999</span>
                <span className="final-price">₹14,999</span>
              </div>
              <button className="click-btn">Shop Now</button>
            </div>
            <div className="images">
              <img src={image1} alt="JBL Headphones" />
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="first-slide">
            <div className="slide-content">
              <p className="brand">boAt Airdopes 131</p>
              <h1>
                FeatherWeight For <br />
                Comfort All Day.
              </h1>
              <div className="price-list">
                <span className="price">₹1,099</span>
                <span className="final-price">₹2,999</span>
              </div>
              <button className="click-btn">Shop Now</button>
            </div>
            <div className="images">
              <img src={image2} alt="boAt Airdopes" />
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="first-slide">
            <div className="slide-content">
              <p className="brand">Sony WH-XB910N</p>
              <h1>
                Give Your Favourite <br />
                Music A Boost.
              </h1>
              <div className="price-list">
                <span className="price">₹13,489</span>
                <span className="final-price">₹14,990</span>
              </div>
              <button className="click-btn">Shop Now</button>
            </div>
            <div className="images">
              <img src={image3} alt="Sony Headphones" />
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      {/* ================= FEATURED PRODUCTS ================= */}
      <div className="Featured-Products">
        <h3>Featured Products</h3>
      </div>

      {/* ================= PRODUCT SLIDER ================= */}
      <Swiper
  modules={[Pagination, Autoplay]}
  slidesPerView={4}
  spaceBetween={20}
  loop={true}
  pagination={{ clickable: true }}
  autoplay={{
    delay: 3000,
    disableOnInteraction: false,
  }}
  breakpoints={{
    0: { slidesPerView: 1 },
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 4 },
  }}
>
        <SwiperSlide>
          <div className="second-slide">
            <p className="name">boAt Airpods 203</p>

            <div className="img">
             <img src={image4} alt="" />
            </div>
            <div className="price">
              <span className="f-price">₹1,074</span>
              <span className="o-price">₹3,999</span>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="second-slide">
            <p className="name">
              JBL Endurance Run <br /> Sports
            </p>
            <div className="img">
              <img src={image5} alt="" />
            </div>
            <div className="price">
              <span className="f-price">₹999</span>
              <span className="o-price">₹1,599</span>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="second-slide">
            <p className="name">boAt Rockerz 255</p>
            <div className="img">
              <img src={image6} alt="" />
            </div>
            <div className="price">
              <span className="f-price">₹899</span>
              <span className="o-price">₹2,990</span>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="second-slide">
            <p className="name">boAt Rockerz 518</p>

            <div className="img">
              <img src={image7} alt="" />
            </div>

            <div className="price">
              <span className="f-price">₹1,299</span>
              <span className="o-price">₹3,990</span>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="second-slide">
            <p className="name">JBL Tune 760NC</p>
            <div className="img">
              <img src={image8} alt="" />
            </div>
            <div className="price">
              <span className="f-price">₹5,999</span>
              <span className="o-price">₹7,999</span>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default Slider;
