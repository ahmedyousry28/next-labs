import React from "react";
import Link from "next/link";

const Categories = ({ categoriesData }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-12 gap-4">
      {categoriesData.map((item) => (
        <div className="card bg-base-100 w-80 shadow-sm" key={item.slug}>
          <div className="card-body">
            <h2 className="card-title">{item.name}</h2>
            <div className="card-actions justify-end">
              <Link className="btn btn-primary" href={`/products/${item.slug}`}>
                View Products
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Categories;
