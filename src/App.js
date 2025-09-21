import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Catalog from '../src/Components/Catalog/Catalog';
import Item from '../src/Components/Item/Items';
import ItemPage from './Components/ItemPage/ItemPage';
import { useState } from 'react';

function App(){
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Catalog />} />
        <Route path="/item/:id" element={<ItemPage />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;