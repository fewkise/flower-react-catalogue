import React from 'react'
import './Colors.css'
const Colors = () => {
  return (
    <div>
            <h2 className="sidebar-title price-title">Price</h2> 
      <label  className="sidebar-label-container">
            <input type="radio" name='test2'/>
            <span className="checkmark">
            </span>All
        </label>
        <label  className="sidebar-label-container">
            <input type="radio" name='test2'/>
            <span className="checkmark">
            </span>$50-100
        </label>
        <label  className="sidebar-label-container">
            <input type="radio" name='test2'/>
            <span className="checkmark">
            </span>$100-200
        </label>
        <label  className="sidebar-label-container">
            <input type="radio" name='test2'/>
            <span className="checkmark">
            </span>$200+
        </label>
    </div>
  )
}

export default Colors
