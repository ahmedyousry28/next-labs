import React from "react";
import ProductsCard from "./ProductsCard";

const Products = ({ productsData }) => {
  console.log(productsData);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-20">
      {productsData.products.map((item) => (
        <ProductsCard item={item} key={item.id} />
      ))}
    </div>
  );
};

export default Products;
