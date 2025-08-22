import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import axios from 'axios'
import './App.css'


function App() {
  const [Products, setProducts] = useState([]); // [state,function to update state]
  useEffect(()=>{
    const fetchData = async ()=>{
      const response = await axios.get("http://localhost:3000/api/products")
      setProducts(response.data);
    }
    fetchData();
  },[])

  return (
    <div>
      <h2>Welcome</h2>
      {
        Products.map((product)=>{
          return (
            <div key={product.id}>
              <p>Product: {product.title}</p>
              <p>Description: {product.description}</p>
              <p>Price: {product.price}</p>
              <img src={product.image} />
            </div>
          )
        })
      }
    </div>
    
  )
}

export default App
