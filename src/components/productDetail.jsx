import axios from "axios";
import React, { useEffect, useState } from "react";
import "../App.css";
import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams();
  console.log("id", id);

  const [data, setdata] = useState([]);
  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`).then((res) => {
      setdata(res.data);
    });
  }, []);
  console.log("hghghgk", data);

  return (
    <div className="detailsDiv">
      <img src={data.image} alt="" />
      <div className="content">
        <h3>{data.title} </h3>
        <h3>{data.category}</h3>
        <h3>{data.description}</h3>
        <h3>{data.price}</h3>
      </div>
    </div>
  );
};

export default ProductDetail;
