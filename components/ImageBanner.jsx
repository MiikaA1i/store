'use client'
import { useState, useRef, useEffect } from "react";

export default function ImageBanner() {

    const [showHighRes, setShowHighRes] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const imgRef = useRef();

    useEffect(() => {
      setShowHighRes(true);
    }, []);

    const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
};
  return (
    <div className="banner-images">

      <img className="low-res-img" src="low_res/banner.jpeg" alt="banner-low-res"/>
      {showHighRes && (
        <img
          ref={imgRef}
          className="high-res-img"
          src="med_res/banner.jpeg"
          alt="banner-high-res"
          style={{ opacity: isLoaded ? 1 : 0 }}
          onLoad={() => setIsLoaded(true)}
        />
      )}

      <div className="cta-btns-container">
        <div>
            <div>
                <h3>Welcome to</h3>
                <h1>Miika's Store!</h1>
            </div>
            <div >
                <button onClick={() => scrollToSection("planner-section")}> Shop Planner</button>
                <button onClick={() => scrollToSection("stickers-section")}>Shop Stickers</button>
            </div>
        </div>
      </div>
    </div>
  );
}