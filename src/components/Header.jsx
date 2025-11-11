import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">F & B</div>
      <nav>
        <ul>
          <li><a href="#">Каталог</a></li>
          <li><a href="#">Галерея</a></li>
          <li><a href="#">О лаборатории</a></li>
          <li><a href="#">Контакты</a></li>
        </ul>
      </nav>
      <div className="icons">
        <span>🔍</span>
        <span>🔄</span>
      </div>
    </header>
  );
};

export default Header;
