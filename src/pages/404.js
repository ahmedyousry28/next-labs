import Error from "@/components/Error";
import React from "react";

const NotFound = () => {
  return <Error />;
};

export default NotFound;

NotFound.getLayout = function (page) {
  return [page];
};
