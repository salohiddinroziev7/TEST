import React from "react";
import "./Catalog.css";

const Catalog = () => {
  const items = [
    { id: 1, name: "Fig. 1 (Plant)", img: "/images/plant.png", text: "Имеется спорная точка зрения, гласящая примерно следующее: активно развивающиеся страны третьего мира своевременно верифицированы." },
    { id: 2, name: "Fig. 2 (Flower)", img: "/images/flower.png", text: "Прежде всего, синтетическое тестирование влечет за собой процесс внедрения и модернизации условий." },
    { id: 3, name: "Fig. 3 (Leaf)", img: "/images/leaf.png", text: "Лишь непосредственные участники прогресса неоднозначны и будут в равной степени предоставлены сами себе для работы." },
    { id: 4, name: "Fig. 4 (Wood)", img: "/images/wood.png", text: "Базовый вектор развития не даёт нам иного выбора, кроме определения новых предложений." },
  ];

  return (
    <section className="catalog">
      <div className="catalog-grid">
        {items.map((item) => (
          <div key={item.id} className="card">
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.text}</p>
            <a href="#" className="btn">
              Подробнее
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Catalog;
