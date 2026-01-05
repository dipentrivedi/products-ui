import axios from "axios";
import { JSX, useState } from "react"
import { Product } from "../../Types/Product";
import "./AddProduct.css";

const AddProduct = (): JSX.Element => {
    const [newProductName, setNewProductName] = useState<string>("");
    const [addeProductSuccess, setAddProductSuccess] = useState<boolean>(false);
    const [addProductError, setAddProductError] = useState<string>("");
    
    const createNewProduct = async (newProductName: string) => {
        try {
          await axios.post<Product>(
            "http://localhost:8080/product", { product_name: newProductName });
          setAddProductSuccess(true);
          setAddProductError("");
        } catch (error) {
          console.error("Error adding products:", error);
          setAddProductError("Failed to add product. Please try again.");
          setAddProductSuccess(false);
        }
    };

    return (
        <div className="add-product-container">
            <h4 className="add-product-header">Add New Product</h4>
            <div>
              <input
                  type="text"
                  placeholder="Product Name"
                  value={newProductName}
                  onChange={(e) => { 
                    setNewProductName(e.target.value); 
                    setAddProductSuccess(false);
                    setAddProductError("") }}
                  className="add-product-input"
              />
              <button className="button" type="button" onClick={() => createNewProduct(newProductName)}>Submit</button>
            </div>

            {addeProductSuccess && <p>Product added successfully!</p>}
            {addeProductSuccess &&
            <button className="button" style={{background: "lightgreen"}} onClick={() => window.location.reload()}>Reload product list</button>}
            {addProductError && <p style={{color: "red"}}>Error adding product</p>}
        </div>
    );
};

export default AddProduct;