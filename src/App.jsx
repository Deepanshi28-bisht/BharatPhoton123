import { Route, Routes } from "react-router-dom";
import "./App.css";
import MainHeader from "./components/header";
import Home from "./components/Home";
import Product from "./components/Product";
import About from "./components/About";
import Menu from "./components/Menu";
import ProductDetail from "./components/productDetail";
import SignUp from "./components/signUp";

function App() {
  return (
    <>
      <MainHeader />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/product" element={<Product/>} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu/>} />
        <Route path="/detail/:id" element={<ProductDetail/>} />
        <Route path="/signup" element={<SignUp/>} />
      </Routes>
    </>
  );
}

export default App;
