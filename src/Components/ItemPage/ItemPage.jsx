import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useProducts from '../../Hooks/UseProducts'      
import Item from '../Item/Items'               
import './ItemPage.css'

export default function ItemPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, loading, error } = useProducts() 

  if (loading) return <div>Загрузка...</div>
  if (error) return <div>Ошибка: {String(error.message ?? error)}</div>

  const product = products.find(p => String(p.id) === String(id))

  if (!product) return <div>Товар не найден</div>

  return (
    <main>
      <Item product={product} />
    </main>
  )
}