import React from "react";
import "./Banner.css";

const Banner = () => {
  return (
    <section className="banner">
      <div className="banner-overlay"></div>
      <div className="banner-content">
        <h1>Крупнейшая коллекция природных артефактов</h1>
        <p>
          Являясь всего лишь частью общей картины, интерактивные прототипы, которые представляют собой яркий пример европейского типа политической и социальной культуры.
        </p>
        <a href="#" className="btn">
          Исследовать →
        </a>
      </div>
    </section>
  );
};

export default Banner;
