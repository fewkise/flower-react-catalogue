import React from 'react'
import './Sidebar.css'
import Category from './Category/Category'
import Price from './Price/Price'
import logoF from '../../Photos/20250905-143910.png'
const Sidebar = ({ category, onCategoryChange, priceRange, onPriceChange }) => {
  return (
    <>
    <section className="sidebar">
        <div className="logo-container">
            <img src={logoF} alt="" />
        </div>
        <Category category={category} onCategoryChange={onCategoryChange}/>
        <Price priceRange={priceRange} onPriceChange={onPriceChange}/>
    </section>
    
    </>
  )
}

export default Sidebar
