import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Project() {
  const navigate = useNavigate();
  const [activeBtn, setActiveBtn] = useState(""); 
  const [showText, setShowText] = useState(false); 

  
  const handleClick = (section) => {
    navigate(`/${section}`);
    setActiveBtn(section);
    setShowText(section === "therd"); 
  };

  
  const style1 = (isActive) => ({
    backgroundColor: isActive ? "#f1bc33" : "transparent",
    color: isActive ? "#000" : "#fff",
  });

  return (
    <div>
      <h2>My Projects</h2>
      <div className="p-btn">
        <button
          className="p-btn-radius1"
          style={style1(activeBtn === "first")}
          onClick={() => handleClick("first")}
        >
          1st Section
        </button>
        <button
          style={style1(activeBtn === "second")}
          onClick={() => handleClick("second")}
        >
          2nd Section
        </button>
        <button
          className="p-btn-radius2"
          style={style1(activeBtn === "therd")}
          onClick={() => handleClick("therd")}
        >
          3rd Section
        </button>
      </div>

      {showText && <p>Salah Mohammad Albro Front-End Developer</p>}
    </div>
  );
}

export default Project;