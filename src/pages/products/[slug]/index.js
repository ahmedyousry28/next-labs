import Products from "@/components/Products";
import axios from "axios";
import { useRouter } from "next/router";
import React from "react";

const Index = ({ productsData }) => {
  const router = useRouter();
  //   const { slug } = router.query;
  //   console.log(slug);
  return <Products productsData={productsData} />;
};

export default Index;

export async function getStaticPaths() {
  return {
    paths: [],
    fallback: "blocking",
  };
}
export async function getStaticProps(contentParams) {
  const { params } = contentParams;
  const { data } = await axios.get(
    `https://dummyjson.com/products/category/${params.slug}`,
  );
  console.log(data);
  return {
    props: {
      productsData: data,
    },
  };
}
