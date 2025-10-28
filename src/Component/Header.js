import { useState } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

function Header() {
   const[activelink , setactivelink] = useState("home")
    return (
     <>
     <nav className="h-nav">
        <h2>Portfolio</h2>
        <div className="h-link">
           <a href="#home" onClick={()=> setactivelink("home")} className={activelink === "home" ? "active" : ""}>Home</a>
           <a href="#skils" onClick={()=> setactivelink("skils")} className={activelink === "skils" ? "active" : ""}>Skils</a>
           <a href="#project" onClick={()=> setactivelink("project")} className={activelink === "project" ? "active" : ""}>Project</a>
        </div>
        <div className="h-icons">
         <div className="link-icon"><FaLinkedinIn/></div>
         <div className="link-icon"><FaFacebookF/></div>
         <div className="link-icon"><FaInstagram/></div>
         <div className="link-icon"><FaGithub/></div>
        </div>
        <div>
          <button className="h-btn"><span>Contact Me</span></button>
        </div>
     </nav>
     
    </>
      
    );
  }
  
  export default Header;