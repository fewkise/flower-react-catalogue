import React from 'react'

const Price = ({ priceRange, onPriceChange }) => {
  const options = [
    { key: 'all', label: 'All', min: 0, max: Infinity },
    { key: '50-100', label: '$50-100', min: 50, max: 100 },
    { key: '100-200', label: '$100-200', min: 100, max: 200 },
    { key: '200+', label: '$200+', min: 200, max: Infinity },
  ];

  const getSelectedKey = () => {
    const pMin = priceRange?.min ?? 0;
    const pMax = priceRange?.max ?? Infinity;
    const found = options.find(o => o.min === pMin && o.max === pMax);
    return found ? found.key : 'all';
  };

  const handleChange = (opt) => {
    onPriceChange({ min: opt.min, max: opt.max });
  };

  const selectedKey = getSelectedKey();

  return (
    <div className='ml'>
      <h2 className="sidebar-title price-title">Price</h2>
      <div>
        {options.map(opt => (
          <label key={opt.key} className="sidebar-label-container">
            <input
              type="radio"
              name="price"
              value={opt.key}
              checked={selectedKey === opt.key}
              onChange={() => handleChange(opt)}
            />
            <span className="checkmark" />
            {opt.label}
          </label>
        ))}
      </div>
    </div>
  );
};

export default Price
