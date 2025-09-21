import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Item.css'
const Item = ({ product }) => {
  const navigate = useNavigate()
  const [price, setPrice] = useState('?')

  const id = product?.id
  const name = product?.name ?? ''
  const description = product?.description ?? ''
  const category = product?.category ?? ''
  const priceRange = Number(product?.priceRange ?? 0)
  const baseprise = Number(product?.baseprise ?? 0)
  const photo = Array.isArray(product?.photo) ? product.photo : []
  const params = Array.isArray(product?.params) ? product.params : []
  const colors = Array.isArray(product?.colors) ? product.colors : []
  const info = Array.isArray(product?.info) ? product.info : []
  const [color, setColor] = useState(() => colors[0] ?? null)
  const [openIndexes, setOpenIndexes] = useState([])

  const toggle = (idx) => {
    setOpenIndexes(prev => {
      if (prev.includes(idx)) {
        return prev.filter(i => i !== idx) 
      } else {
        return [...prev, idx] 
      }
    })
  }
  useEffect(() => {
      setPrice(baseprise)
  }, [baseprise])

  if (!product) return <div>Товар не найден</div>

  return (
    <article className="item">
      <div className="photos">
        {photo
          .filter(p => !color || p.color === color)       
          .map((p, i) => (
            <figure key={i}>
              <img src={p.img} alt={p.label ?? name} />
              {p.label && <figcaption>{p.label}</figcaption>}
            </figure>
          ))}
      </div>

      <div className="description">
        <h2>{name}</h2>
        <p>{description}</p>
        <p className="itogPrice"> ${price}</p>
        {colors.length > 0 && (
          <div className="colors">
            <p>Цвет:</p>
            {colors.map((curColor, i) => (
              <button
                key={i}
                style={{ backgroundColor: curColor, width: 24, height: 24, margin: 4 }}
                className={color === curColor ? 'btnStyle active' : 'btnStyle'}
                onClick={() => setColor(curColor)}
              />
            ))}
          </div>
        )}
        
        <ul className="params">
          {params.map((param, i) => {
            const paramPrice = Number(param.price ?? 0)
            const total = baseprise + paramPrice
            return (
              <li key={i}>
                <button
                  onClick={() => setPrice(total)}
                  className={Number(price) === total ? 'activeBtn' : ''}
                >
                  <strong>{param.name}:</strong> {param.value}
                  {param.price ? <span> (+${param.price})</span> : null}
                </button>
              </li>
            )
          })}
        </ul>
          <ul className="info">
      {info.map((inf, i) => {
        const isOpen = openIndexes.includes(i)
        return (
          <li key={i} className="info-item">
            <button
              type="button"
              className="info-title"
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              aria-controls={`info-desc-${i}`}
            >
              <strong>{inf.name}</strong>
            </button>

            <div
              id={`info-desc-${i}`}
              className={`info-desc ${isOpen ? 'open' : ''}`}
              role="region"
              aria-hidden={!isOpen}
            >
              <p>{inf.value}</p>
            </div>
          </li>
        )
      })}
    </ul>
        
        <button className='back' onClick={() => navigate(-1)}>Back to catalog</button>
      </div>
    </article>
  )
}

export default Item