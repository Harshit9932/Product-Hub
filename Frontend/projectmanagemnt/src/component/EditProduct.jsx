import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductService from '../services/product.services';

const EditProduct = () => {
  const { id } = useParams();

const [product, setProduct] = useState({
  productName: "",
  description: "",
  price: "",
  status: ""
});

const [msg, setMsg] = useState("");

  useEffect(() => {
    // Fetch product data by ID
    new ProductService().getProductById(id).then((response) => {
      setProduct(response.data);
      console.log(response.data );
    }).catch((error) => {
      console.log("Error fetching product", error);
    });
  }, [id]);

  const handleChange = (e) => {
    const value = e.target.value;
    setProduct({ ...product, [e.target.name]: value });
  };

  const ProductUpdate = (e) => {
    e.preventDefault();
    new ProductService().editProductById(id, product).then((response) => {
      setMsg("Product updated successfully");
      // Optionally, redirect or reset form
    }).catch((error) => {
      console.log("Something went wrong", error);
      setMsg("Error updating product");
    });
  };

  return (
    <div>
      <div>
        <form className='border border-black p-6 w-96 mx-auto' onSubmit={(e) => ProductUpdate(e)}>
          <h1 className='text-2xl mb-3'>Edit Product</h1>

          {msg && (
            <p className={`p-2 mb-3 ${msg.includes('successfully') ? 'bg-green-500' : 'bg-red-500'} text-white`}>
              {msg}
            </p>
          )}

          <div className='flex flex-col gap-3'>
            <div className='flex flex-col'>
              <label>Enter Product Name</label>
              <input
                type="text"
                name="productName"
                className='border border-black px-2 py-1 border p-2 transition-transform duration-300 hover:scale-105 focus:scale-105'
                onChange={(e) => handleChange(e)}
                value={product.productName}
              />
            </div>

            <div className='flex flex-col'>
              <label>Enter Description</label>
              <input
                type="text"
                name="description"
                className='border border-black px-2 py-1 border p-2 transition-transform duration-300 hover:scale-105 focus:scale-105'
                onChange={(e) => handleChange(e)}
                value={product.description}
              />
            </div>

            <div className='flex flex-col'>
              <label>Enter Price</label>
              <input
                type="text"
                name="price"
                className='border border-black px-2 py-1 border p-2 transition-transform duration-300 hover:scale-105 focus:scale-105'
                onChange={(e) => handleChange(e)}
                value={product.price}
              />
            </div>

            <div className='flex flex-col'>
              <label>Status</label>
              <select
                name="status"
                className='border border-black px-2 py-1 border p-2 transition-transform duration-300 hover:scale-105 focus:scale-105'
                onChange={(e) => handleChange(e)}
                value={product.status}
              >
                <option value="">Select status</option>
                <option value="available">Available</option>
                <option value="unavailable">Unavailable</option>
              </select>
            </div>

            <button type="submit" className='bg-blue-500 text-white px-4 py-2 rounded dark:md:hover:bg-blue-700'>
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


export default EditProduct