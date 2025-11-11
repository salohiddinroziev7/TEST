import React from "react";
import "./NewArtifacts.css";

const NewArtifacts = () => {
  return (
    <section className="artifacts">
      <h2>Новые артефакты</h2>
      <div className="artifacts-content">
        <div className="artifacts-images">
          <img src="/images/flower1.png" alt="Артефакт 1" />
          <img src="/images/flower2.png" alt="Артефакт 2" />
          <img src="/images/leaf.png" alt="Артефакт 3" />
          <img src="/images/wood.png" alt="Артефакт 4" />
        </div>
        <div className="artifacts-text">
          <h3>Kurische Nehrung 14</h3>
          <p>
            Вот вам яркий пример современных тенденций - начало повседневной работы по формированию позиции выявляет срочную потребность методов управления процессами. 
Есть над чем задуматься: представители современных социальных резервов своевременно верифицированы.  
          </p>
          <br />
          <p>
            Есть над чем задуматься: представители современных социальных резервов своевременно верифицированы.
          </p>
          <a href="#" className="btn">Читать далее →</a>
        </div>
      </div>
    </section>
  );
};

export default NewArtifacts;
