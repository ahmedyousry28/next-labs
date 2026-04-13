import Posts from "@/components/Posts";
import axios from "axios";
import React from "react";

const Index = ({ postsData }) => {
  return <Posts postsData={postsData} />;
};

export default Index;

export async function getStaticProps() {
  const { data } = await axios.get("http://localhost:3000/api/posts");
  return {
    props: {
      postsData: data,
    },
  };
}
