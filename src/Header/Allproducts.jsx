import React, { useState } from 'react'
import productsData from '../Data/data/productsData'
import "./Allproducts.css"
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useNavigate } from "react-router-dom";
import { addToCart } from '../Cart Page/cartSlice'

function Allproducts() {
    const [products,setProducts]=useState(productsData)
    const dispatch = useDispatch()
    const navigate = useNavigate();

    const filterProds= (category) => {
        if (category === "All"){
            setProducts(productsData)
        }else{
            const filterProducts =  productsData.filter(
                items => items.category === category
            )
        
        setProducts(filterProducts)
      }}

  const add = (item) => {
    dispatch(addToCart( item))
    navigate("/cart");
  }
  return (
    <div>
        <div className="allproducts">
            <h2>Top Products</h2>
        </div>
        <div className="allproducts-btn">
            <button className='btns' onClick={()=>filterProds("All")}>All</button>
            <button className='btns' onClick={()=>filterProds("Headphones")}>Headphones</button>
            <button className='btns'  onClick={()=>filterProds("Earbuds")}>Earbuds</button>
            <button className='btns'  onClick={()=>filterProds("Earphones")}>Earphones</button>
            <button className='btns' onClick={()=>filterProds("Neckbands")}>Neckbands</button>
        </div>
        <div className="products-card">
            {
                products.map((items)=>(
                    <div className='product-card' key={items.id}>
                        <div className='cards'>
                           <Link to={`/productdetail/${items.id}`}> 
                              <img src={items.images[0]} alt={items.title} />
                           </Link>
                            <div className="stars">★★★★★</div>

                            <h5>{items.title}</h5>
                            <h6>{items.info}</h6>

                            <div className="line"></div>

                            <div className="price1">
                                <div className="finalPrice">
                                    <h4 className='final'>₹{items.finalPrice}</h4>
                                    <h4 className='original'>₹{items.originalPrice}</h4>
                                    </div>

                                    <button 
                                    className='btn-product' 
                                    onClick={()=>add( items)}
                                    >
                                        Add to cart</button>
                            </div>

                        </div>
                    </div>


                ))

            }
        </div>
    </div>
  )
}

export default Allproducts