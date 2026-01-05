'use client'

import { JSX, useEffect, useState } from "react";
import "./ProductList.css";
import { Product } from "../Types/Product";
import axios from "axios";
import AddProduct from "./AddProduct/AddProduct";


const ProductList = (): JSX.Element => {
  const [ products, setProducts] = useState<Product[]>([]);
  const [ showAddProduct, setShowAddProduct ] = useState<boolean>(false);

  const loadProducts = async () => {
    try {
      const response = await axios.get<Product[]>("http://localhost:8080/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]); // Ensure products is always an array even on error
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);  

  return (
    <div>
      <div className="product-list">
        <h4 className="product-list-header">Product List</h4>
        <div style={{justifyItems: "left"}}>
        {products.length > 0 && products.map((product) => (
          <ul className="product-list-item" key={product.product_name}>
            <li>{products.indexOf(product) + 1}</li>
            <li>{product.product_name}</li>
          </ul>
        ))}
        </div>
      </div>
      <button className="button" onClick={() => setShowAddProduct(true)}>Add Product</button>
      {showAddProduct && <AddProduct />}
    </div>
  );
}

export default ProductList;

