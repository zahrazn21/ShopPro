import { Route, Routes } from "react-router-dom";
import "./App.css";
import Dasboard from "./components/main/dasboard";
import Login from "./components/login/login";
import SignUp from "./components/signUp/signUp";
import ShowProduct from "./components/products/showProduct";
import ShowAllProducts from "./components/products/showAllProducts";
import Basket from "./components/basket/cart";
import Cart from "./components/basket/cart";

function App() {
  return (
    <>
      <Routes>
        <Route path="/dashboard" element={<Dasboard></Dasboard>}></Route>
        <Route
          path="/product/:id"
          element={<ShowProduct></ShowProduct>}
        ></Route>
        <Route
          path="/allproducts"
          element={<ShowAllProducts></ShowAllProducts>}
        ></Route>
        <Route
          path="/cart"
          element={<Cart></Cart>}
        ></Route>

        <Route path="/" element={<Login></Login>} />
        <Route path="/signup" element={<SignUp></SignUp>} />
      </Routes>
    </>
  );
}

export default App;
