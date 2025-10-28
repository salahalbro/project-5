import { FaRegArrowAltCircleRight } from "react-icons/fa";

function Home() {
    return (
      <>
        <div className="home-parent">
        <div className="home-inf">
          <h2>Welcome my Portfolio</h2>
          <h3>Hello my name is salah Mohammad Albro</h3>
          <p className="typing">Front-End Developer React</p>
          <p className="Summary">Front-End Developer with experience in designing and developing modern, responsive user interfaces.
             Proficient in HTML, CSS, JavaScript, and React, with a strong focus on performance, usability, and clean design.
            Passionate about creating seamless user experiences across all devices and browsers.
          </p>
          <div className="div">
          <h4>Let's get in touch</h4> 
          <FaRegArrowAltCircleRight />
          </div>
        </div> 
        <div className="home-animashin">
          <div className="out-circl">
            <div className="html">Html</div>
            <div className="css">Css</div>
            <div className="js">Js</div>
            <div className="react">React</div>
          </div>
        </div>
        <img src="/images/1.png" style={{ height : "400px"}}/>
       </div>
      </>
    );
  }
  
  export default Home;