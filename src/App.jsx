import './App.css'
   import {useState} from "react"
export default function App() {
    const[name,setName]=useState("")
    const[categories,setCategory]=useState("ALL")
    const products=[
  {
    "name": "Apple iPhone 14",
    "price": 799,
    "category": "Electronics"
  },
  {
    "name": "Nike Air Max 270",
    "price": 150,
    "category": "Footwear"
  },
  {
    "name": "Samsung Galaxy S23",
    "price": 849,
    "category": "Electronics"
  },
  {
    "name": "Levi's Slim Fit Jeans",
    "price": 60,
    "category": "Clothing"
  },
  {
    "name": "Sony WH-1000XM5 Headphones",
    "price": 399,
    "category": "Electronics"
  },
  {
    "name": "Adidas Running T-Shirt",
"price": 35,
    "category": "Clothing"
  },
  {
    "name": "Puma Sneakers",
    "price": 120,
    "category": "Footwear"
  },
  {
    "name": "JBL Bluetooth Speaker",
    "price": 99,
    "category": "Electronics"
  },
  {
    "name": "Zara Hoodie",
    "price": 45,
    "category": "Clothing"
  },
  {
    "name": "Reebok Walking Shoes",
    "price": 80,
    "category": "Footwear"
  }
];
   const filtered = products
       .filter((pro) =>categories==="ALL"|| pro.category.toLowerCase() === categories.toLowerCase())
       .filter((pro)=> pro.name.toLowerCase().includes(name.toLowerCase())
   
  );

   
  return (
      <div>
        <br/>
        
      <input  type="text"
          placeholder="Search with name"
          onChange={(e)=>{setName(e.target.value)}}
          />
          <select onChange={(e)=>setCategory(e.target.value)}>
          <option value="ALL">ALL</option>
          <option value="electronics">Electronics</option>
          <option value="footwear">Footwear</option>
          <option value="clothing">Clothing</option>
              
          </select>
          <div className="container">
          {filtered.map((pr,i)=>(
          <div key={i}  className="main">
              <div><h1>{pr.name}</h1>
              <p>{pr.price}</p>
              <p>{pr.category}</p>
                  </div>
          </div>
          ))}
      </div>
          </div>
  );
}


   

