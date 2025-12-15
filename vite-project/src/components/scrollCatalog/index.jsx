import React, { useRef } from "react";
import style from "./style.module.css";

import accessoryIcon from "../../assets/accessory.png";
import tshirtIcon from "../../assets/tshirt.png";
import hoodieIcon from "../../assets/hoodie.png";
import jacketIcon from "../../assets/jacket.png";
import pantsIcon from "../../assets/pants.png";
import certificateIcon from "../../assets/certificate.png";

const ScrollCatalog = () => {
  const categories = [
    { name: "Аксессуары", icon: accessoryIcon },
    { name: "Футболки", icon: tshirtIcon },
    { name: "Толстовки", icon: hoodieIcon },
    { name: "Куртки", icon: jacketIcon },
    { name: "Штаны", icon: pantsIcon },
    { name: "Сертификаты", icon: certificateIcon },
  ];

  const catalogRef = useRef(null);
  const handleWheel = (e) => {
    if (catalogRef.current) {
      e.preventDefault();
      catalogRef.current.scrollLeft += e.deltaY;
    }
  };

  return (
    <div className={style.catalogSection}>
      <div className={style.catalogContainer} ref={catalogRef} onWheel={handleWheel}>
        <div className={style.catalogWrapper}>
          <nav className={style.catalogNav}>
            <ul className={style.categoryList}>
              {categories.map((cat, i) => (
                <li key={i} className={style.categoryItem}>
                  <a href="#" className={style.categoryLink}>
                    <div className={style.categoryContent}>
                      <img src={cat.icon} alt={cat.name} className={style.categoryIcon} />
                      <span className={style.categoryName}>{cat.name}</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default ScrollCatalog;
