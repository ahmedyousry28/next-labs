import { useRouter } from "next/router";
import React from "react";

const Index = () => {
  const router = useRouter();
  //   const { params = [] } = router.query;
  // console.log(router.query.params);
  //   if(params.length){}
  return <div>Index</div>;
};

export default Index;
