import Image from "next/image";
import React from "react";

const ProductsCard = ({ item }) => {
  const { title, description, price, images } = item;
  return (
    <div className="card bg-base-100 w-70 shadow-sm">
      <figure>
        <Image src={images[0]} alt={title} width={250} height={200} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>{description}</p>
        <div className="card-actions justify-end">
          <p className="text-lg">{price}</p>
          <button className="btn btn-primary">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default ProductsCard;
