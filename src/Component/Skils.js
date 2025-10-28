
import React, { useState } from "react";
import CircularProgress from "./Circle";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

function Skils() {
  const skills = [
    { id: 1, percentage: 92 ,label: "HTML"},
    { id: 2, percentage: 93 ,label: "CSS"},
    { id: 3, percentage: 94 ,label: "Bootstrap"},
    { id: 4, percentage: 92 ,label: "JavaScript(Es6+)"},
    { id: 5, percentage: 89 ,label: "React js"},
    { id: 6, percentage: 90 ,label: "Responsive Design"},
    { id: 7, percentage: 91 ,label: "Frontend Developer"},
    { id: 8, percentage: 60 ,label: "UI && UX"},
    { id: 9, percentage: 88 ,label: "GitHub"},
  ];

  const [current, setCurrent] = useState(0);

  const slidesPerPage = 3;
  const totalSlides = Math.ceil(skills.length / slidesPerPage);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const startIndex = current * slidesPerPage;
  const visibleSlides = skills.slice(startIndex, startIndex + slidesPerPage);

  return (
    <div className="slider-container">
      <h2>Skils</h2>
      <div className="slides">
        {visibleSlides.map((item) => (
          <div key={item.id} className="circle-item">
            <CircularProgress percentage={item.percentage} />
            <p>{item.label}</p>
          </div>
        ))}
      </div>

      <button className="arrow left" onClick={prevSlide}>
      < FaArrowLeft/>
      </button>
      <button className="arrow right" onClick={nextSlide}>
        <FaArrowRight/>
      </button>
    </div>
  );
}

export default Skils;
