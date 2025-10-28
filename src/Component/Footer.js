import { FaLinkedinIn } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";


function Footer(){
    
    return(
    <div>
        <div className="footer">
          <a href="#top"><h2>Portfolio</h2></a>
          <div className="h-icons">
         <div className="link-icon"><FaLinkedinIn/></div>
         <div className="link-icon"><FaFacebookF/></div>
         <div className="link-icon"><FaInstagram/></div>
         <div className="link-icon"><FaGithub/></div>
        </div>
        </div>
    </div>
   
    )
}

export default Footer