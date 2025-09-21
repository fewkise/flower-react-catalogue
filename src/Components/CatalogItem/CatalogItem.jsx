import React from 'react'
import './CatalogItem.css'
import { useState } from 'react';
import { Link } from "react-router-dom";
const CatalogItem = ({product}) => {
  const { id, name, description, baseprise, photo = [], params = [] } = product;
    const colors = product?.colors ?? [];
  
    const [color, setColor] = useState(() => colors[0] ?? null);
    const [price, setPrice] = useState('?')
    if (!product) return null;
  
    
    return (
      <article className="catalog-item">
        <Link to={`/item/${id}`} style={{ textDecoration: 'none', color: 'inherit' }} >
            <div className="photos">
    {photo
      .filter(p => !color || p.color === color) 
      .map((p, i) => (
        <figure key={i}>
          <img src={p.img} alt={p.label || name} />
          {p.label && <figcaption>{p.label}</figcaption>}
        </figure>
      ))}
  </div>
  <h2>{name}</h2>
  </Link>
      <div className="description">
        <p className='baseprice'>${baseprise}</p>
      {Array.isArray(colors) && colors.length > 0 && (
          <div className="colors">
        {colors.map((curColor, i) => (
          <button key={i} style={{ backgroundColor: curColor }}
          className={color === curColor ? "btnStyle active" : "btnStyle"}
          onClick={() => { setColor(curColor) }}
          >
          </button>
        ))}
      </div>
    )}  
      </div>
      </article>
    );
}

export default CatalogItem
