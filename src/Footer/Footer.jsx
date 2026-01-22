import React from "react";
import { footMenu, footSocial } from "../Data/data/footerData";
import "./footer.css"

const Footer = () => {
  return (
    <div>
    <footer className="footer">
      {/* Subscription Section */}
      <div className="tech-shop">
        <h2>Tech-shop</h2>
        <p>
          Subscribe to our email alerts to receive <br />
          early discount offers, and new products <br />info.
        </p>
        <input type="text" placeholder="Email Address*" /><br />
        <button className="subscribe-btn">Subscribe</button>
</div>
{/* Footer Menus */}
      <div className="footer-menus">
        {footMenu.map((menu) => (
          <div className="foot-menu" key={menu.id}>
            <h2>{menu.title}</h2>
            <ul>
              {menu.menu.map((item) => (
                <li key={item.id}>
                  <a href={item.path}>{item.link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
        
      
      </footer>

      
      
      <div className="footer-copy">
    <p> 2025 | Tech-Shop. All Rights Reserved ©.</p>
    
    {/* Social Icons */}
        <div className="social-icons">
          {footSocial.map((social) => {
            const Icon = social.icon;
            return (
              <a key={social.id} href={social.path} className="social-link">
                <Icon />
              </a>
            );
          })}
        </div>
      </div>
  
    
    </div>
  );
};

export default Footer;
