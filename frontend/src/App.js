import React from 'react';
import AddProduct from './components/AddProduct';
import ProductList from './components/ProductList';

export default function App() {
  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Products Demo</h1>
      <AddProduct />
      <hr />
      <ProductList />
    </div>
  );
}
