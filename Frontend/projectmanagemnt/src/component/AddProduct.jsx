import React, { useState } from 'react'
import ProductService from '../services/product.services';

const AddProduct = () => {

  const[productName, setProductName] = useState({
    productName:"",
    description:"",
    price:"",
    status:""
  });
  const[msg , newmsg] = useState("");

  const handleChange=(e)=>{
    const value = e.target.value;     //value = input box me jo bhi type karenge wo value variable me store ho jayega
    setProductName({...productName, [e.target.name]:value})     // ...productName →    purana data safe rakhta hai  
      //[e.target.name]: value     ye name se pta krega kon se input box me change hua hai aur uske hisab se value update krega
                                                              
  }
  const ProductRegister=(e)=>{    // ProductRegister = button click → data uthao → backend ko bhejo → save karo

    e.preventDefault();    //form reload hone se rokta hai
    
    new ProductService().saveProduct(productName).then((response)=>{   // ye product service se data ko banceknd me store kr dega fir response front end pr kr dega 
       // jab backend se response aa jaye, tab ye code chalao  then((response)
    newmsg("Product added successfully");
    setProductName({    
      productName:"",
      description:"",
      price:"",
      status:""
    });     //  form submit hone ke baad input box ko empty karne ke liye 
     
  }). catch((error)=>{
    console.log("Something went wrong", error);
  });
  }

  return (
    <div >
        
        
        <div> 
         
          <form  className='border border-black p-6 w-96 mx-auto'   onSubmit={(e)=> ProductRegister(e)}>
             <h1 className='text-2xl mb-3 '>AddProduct</h1>

             {msg && 
             <p className='bg-green-500 text-white p-2 mb-3 '>{msg}</p>
             }
            <div  className='flex flex-col gap-3 '>
            
            <div className=' flex flex-col'>
              <label>Enter Product Name</label>
              <input type="text"
               name="productName" 
               className='border border-black px-2 py-1 border p-2 transition-transform duration-300 hover:scale-105 focus:scale-105 '
               onChange={(e)=>handleChange(e)}
                value={productName.productName}        // productName.productName = ""  input box ki actual value hai jo state me store hai

               />
            </div>
            <div className=' flex flex-col'>
              <label>Enter Description </label>
              <input type="text"
               name="description"  
                className='border border-black px-2 py-1 border p-2 transition-transform duration-300 hover:scale-105 focus:scale-105 '
                onChange={(e)=>handleChange(e)}
                value={productName.description}  />    

                
            </div>
            <div className=' flex flex-col'>
              <label>Enter Price</label>
              <input type="text"
               name="price"
                className='border border-black px-2 py-1 border p-2 transition-transform duration-300 hover:scale-105 focus:scale-105'
                onChange={(e)=>handleChange(e)}
                value={productName.price}/>
            </div>

            <div className=' flex flex-col'>
            <label>Status</label>
            <select name="status" id="status"
             placeholder="select status"
             className='border border-black px-2 py-1 border p-2 transition-transform duration-300 hover:scale-105 focus:scale-105' onChange={(e)=>handleChange(e)}
             value={productName.status}>
            <option value="">Select status</option>
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
            </select>
                
            </div>

            <button type="submit"
             className='bg-blue-500 text-white px-4 py-2 rounded dark:md:hover:bg-blue-700'>Submit</button>
              </div  >
          </form>
        </div>
        </div>
  )
}

export default AddProduct