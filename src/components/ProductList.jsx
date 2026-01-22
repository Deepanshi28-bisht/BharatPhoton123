import React, { useEffect, useState } from "react";
import "../App.css";
import axios from "axios";
import { Link } from "react-router-dom";
const ProductList = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then((response) => {
      setData(response.data);
     
    });
  }, []);
   console.log("dataaaaaaaa",data);
  return (
    <>
 {data.map((item)=>{
    return(
      <Link to={`/detail/${item.id}`} key={item.id} className="LinkCls">
 <div className="product-div">
      <img src={item.image} alt="" height={180} width={200} />
      <div className="details">
        <h2>{item.title}</h2>
        <h3>{item.description}</h3>
        <h4>₹{item.price}</h4>
      </div>
      <button className="cartbtn">Add to Cart</button>
    </div>
    </Link>
    )
 })}
   
    </>
  );
};

export default ProductList;
