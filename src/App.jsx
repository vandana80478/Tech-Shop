import React from 'react'
import Navbar from './Header/Navbar'
// import { FaHome } from "react-icons/fa";     
// import { MdEmail } from "react-icons/md";    
// import { BsFillPersonFill } from "react-icons/bs";
// import Allproducts from './Header/Allproducts';
// import Slider from './Sliders/Slider'; 
import Advantages from './Header/Advantages';
import Footer from './Footer/Footer';
import Routing from './Routing/Routing';
import ScrollUp from './Header/ScrollUp';
// import Login from './Forms/Login';
// import Signup from './Forms/Signup';



const App = () => {
  return (
    <div>
      <Navbar/>
      <ScrollUp/>
        {/* <Slider/> */}
       <Routing/>
         <Advantages/>
           <Footer/>
    
     
    
      {/* <Signup/> */}
    
      {/* <Login/> */}
      
    </div>
  )
}

export default App