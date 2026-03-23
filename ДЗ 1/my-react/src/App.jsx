import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header'
import ProductList from './ProductList'

function App() {
  const products = [
    { id: 1, title: "Продукт 1", price: 100, inStock: true }, 
    { id: 2, title: "Продукт 2", price: 1000, inStock: false }, 
    { id: 3, title: "Продукт 3", price: 2500, inStock: true },  
  ];

  const handleProductSelect = (id) => {
    alert("Вы выбрали продукт с ID: " + id);
  };

  return (
    <>
      <Header/>
      <ProductList products={products} onSelectProduct={handleProductSelect} />
    </>
  )
}

export default App
