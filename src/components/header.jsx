import { Link,useLocation } from "react-router-dom";
import "../App.css";
const MainHeader = () => {
 const pathname=useLocation();
 console.log(pathname.pathname);
 
  return (
    <div className="main-header">
      <div className="logo"></div>
      <nav>
        <ul>
          <li>
            <Link to="/" className={pathname.pathname=="/"?"active":""}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/product" className={pathname.pathname=="/product"? "active":""}>
              Product
            </Link>
          </li>

          <li>
            <Link to="/about" className={pathname.pathname=="/about"? "active":""}>
              About
            </Link>
          </li>

          <li>
            <Link to="/menu" className={pathname.pathname=="/menu"? "active":""}>
              Menu
            </Link>
          </li>
        </ul>
      </nav>
      <button className="signup-btn"> <Link to="/signup">Sign Up</Link></button>
    </div>
  );
};

export default MainHeader;
