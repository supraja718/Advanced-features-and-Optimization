import React from 'react';
import { useDispatch } from 'react-redux';
import { createProduct } from '../features/productsSlice';

export default function AddProduct() {
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData();
    formData.append('name', form.name.value);
    formData.append('price', form.price.value);
    formData.append('description', form.description.value);
    if (form.image.files[0]) formData.append('image', form.image.files[0]);

    dispatch(createProduct(formData));
    form.reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name</label>
        <input name="name" required />
      </div>
      <div>
        <label>Price</label>
        <input name="price" type="number" />
      </div>
      <div>
        <label>Description</label>
        <textarea name="description" />
      </div>
      <div>
        <label>Image</label>
        <input name="image" type="file" accept="image/*" />
      </div>
      <button type="submit">Add Product</button>
    </form>
  );
}
