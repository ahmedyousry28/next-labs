import Categories from "@/components/Categories";
import axios from "axios";
import React from "react";

const Index = ({ categoriesData }) => {
  return <Categories categoriesData={categoriesData} />;
};

export default Index;

export async function getStaticProps() {
  const { data } = await axios.get("https://dummyjson.com/products/categories");
  return {
    props: {
      categoriesData: data,
    },
  };
}
