import { JSX } from "react";
import ProductList from "./Products/ProductList";
import "./globals.css";

const Home = (props: any): JSX.Element => {
  return (
    <main className="main">
      <ProductList />
    </main>
  );
}

export default Home;