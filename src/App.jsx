
import React, { useEffect, useState } from 'react'

const App = () => {
  const[product,setProduct] = useState([])
  const getData = async () => {
    try {
      const response = await fetch(
        "https://api.escuelajs.co/api/v1/products?offset=0&limit=43"
      );

      if (!response.ok) {
        throw new Error("API failed");
      }

      const data = await response.json();
      setProduct(data);
      console.log(data);
    } catch (error) {
      console.log("Error:", error.message);
    }
  };
 




   return (
    <div className=' bg-taupe-500'>
         <button className='text-5xl font-bold  active:scale-95 bg-amber-400 p-2 rounded-2xl m-2' onClick={getData}>click me</button>
 
    <div className='w-full h-auto flex flex-wrap justify-center  bg-taupe-500 gap-4'>
     {product.map((elem)=>(
      <div className='flex flex-col max-w-[300px] rounded-2xl p-1 bg-gray-600  justify-center items-center ' key={elem.id}>
        <h1 className='font-xl font-bold '>{elem.title}</h1>
        <img className='w-[40vh] h-auto object-cover  ' src={elem.images} alt="" />
        <p className='leading-tight text-sm shadow-xl mb-1 p-1'>{elem.description}</p>
        <h3 className='font-3xl font-medium mb-1 bg-amber-400 px-3 py-2 rounded-2xl'>Price: {elem.price}</h3>
      </div>
     ))}
    </div>
       </div>
  );
};

export default App

