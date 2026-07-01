import React, { useState,useEffect } from 'react'
import ProductService from '../services/product.services';
import { Link } from 'react-router';



const Home = () => {

  const[ProductList, setProductList] = useState([]);
  useEffect(() => {
    init();
  
}, []);

const[msg, setMsg] = useState("");

const init =()=>{
  new ProductService().getProductList().then((response) => {
    console.log(response.data);
    setProductList(response.data);

  }).catch((error) => {
    console.log("something went wrong",error);
  });
}


  const deleteProduct=(id)=>{
    new ProductService().deleteProductById(id).then((response)=>{
      init();
      setMsg("Product deleted successfully");
    }).catch((error)=>{
        alert("Something went wrong", error);
      })
    }
  return (

    <div>
      

    <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default w-\[1200px] mx-auto">
       <div className='text-lg font-bold text-center py-4' > All Product List</div>
       {msg && <div className='text-green-500 text-center mb-4'>{msg}</div>}

    <table className="border border-black  rounded-2xl p-6 h-full w-\[1200px] mx-auto">

        <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
          
            <tr>
                <th scope="col" className="px-6 py-3 text-[19px] font-bold">
                    Sl no.
                </th>
                  <th scope="col" className="px-6 py-3 text-[19px]  font-bold">
                    Product name
                </th>
                <th scope="col" className="px-6 py-3 text-[19px]  font-bold">
                    Product id
                </th>
                <th scope="col" className="px-6 py-3 text-[19px]  font-bold">
                    Description
                </th>
                <th scope="col" className  ="px-6 py-3 text-[19px]  font-bold">
                    Price
                </th>
                <th scope="col" className="px-6 py-3 text-[19px]  font-bold">
                    Status
                </th>
                <th scope="col" className="px-6 py-3  text-[19px]  font-bold">
                    Action
                </th>
            </tr>
        </thead>
        <tbody>

          {ProductList.map((product, index) => (
             <tr key={product.id} className="bg-neutral-primary border-b border-default">
              
                <td className="px-6 py-4">
                    {index+1}
                </td>
                
                <td className="px-6 py-4">
                  {product.productName}
                </td>   
                 <td className="px-6 py-4">
                    {product.id}
                </td>

                <td className="px-6 py-4">
                    {product.description}
                </td>  
                <td className="px-6 py-4">
                    {product.price}
                </td>   
                <td className="px-6 py-4">
                    {product.status}
                </td>   
                <td className="px-6 py-4">
                    <Link to={"/editProduct/"+ product.id} className='bg-green-500 text-white px-4 py-2 rounded mr-2 dark:md:hover:bg-green-700'>Edit</Link>
                    <button onClick={()=>deleteProduct(product.id)} className='bg-red-500 text-white px-4 py-2 rounded dark:md:hover:bg-red-700' >Delete</button>
                </td>   
            </tr>
          ))}
        </tbody>
    </table>
</div>

    </div>
  )
}

export default Home