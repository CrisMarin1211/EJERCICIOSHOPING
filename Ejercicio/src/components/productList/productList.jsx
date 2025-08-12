import ProductItem from "../productItem/productItem.jsx";
import React from "react";
import "./productList.css";

const ProductList = ({ products, addToCart }) => {
  return (
    <section className="product-list">
      {products.map((product) => (
        <ProductItem key={product.id} product={product} addToCart={addToCart} />
      ))}
    </section>
  );
};

export default ProductList;
