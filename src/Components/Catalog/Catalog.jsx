import React from 'react'
import useProducts from '../../Hooks/UseProducts'
import CatalogItem from '../CatalogItem/CatalogItem';
import { useEffect, useState, useMemo } from 'react';
import './Catalog.css'
import Nav from '../Nav/Nav';
import Sidebar from '../Sidebar/Sidebar';
const Catalog = () => {
  const { products, loading, error } = useProducts();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All'); 
  const [priceRange, setPriceRange] = useState({ min: 0, max: Infinity });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(p => {
      if (q && !((p.name || '').toLowerCase().includes(q))) return false;

      if (category && category !== 'All') {
        if ((p.category || '') !== category) return false;
      }

      const price = Number(p?.priceRange ?? 0);
      if (isFinite(priceRange.min) && price < priceRange.min) return false;
      if (isFinite(priceRange.max) && price > priceRange.max) return false;
      return true;
    });
  }, [products, query, category, priceRange]);

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error.message}</div>;
  if (!products.length) return <div>Нет товаров</div>;

  return (
    <>
      <div className='catalogHolder'>
        <Sidebar
          category={category}
          onCategoryChange={setCategory}
          priceRange={priceRange}
          onPriceChange={setPriceRange}
        />
        <div>
          <input
            type="text"
            placeholder="Enter what you want"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
        <div className='catalog'>
          {filtered.map(p => <CatalogItem key={p.id} product={p} />)}
        </div>
      </div>
    </>
  );
}

export default Catalog



