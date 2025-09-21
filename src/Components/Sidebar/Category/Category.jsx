import React from 'react'
import './Category.css'
const Category = ({ category, onCategoryChange }) => {
  const options = ['All', 'Blush', 'Lips', 'Equipment'];

  return (
    <div>
      <h2 className="sidebar-title">Category</h2>
      <div>
        {options.map(opt => (
          <label key={opt} className="sidebar-label-container">
            <input
              type="radio"
              name="category"
              value={opt}
              checked={category === opt}
              onChange={() => onCategoryChange(opt)}
            />
            <span className="checkmark" />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}

export default Category
