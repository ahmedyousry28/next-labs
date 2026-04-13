import React from "react";
import Link from "next/link";

const Posts = ({ postsData }) => {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-12 gap-4 justify-items-center
    
    "
    >
      {postsData.map((post) => (
        <Link
          className="card bg-base-100 w-80 shadow-sm hover:scale-105 hover:cursor-pointer transition-all duration-200"
          key={post._id}
          href={`posts/${post._id}`}
        >
          <div className="card-body">
            <h2 className="card-title">{post.title}</h2>
            <p className=" w-full line-clamp-3 ">{post.body}</p>
            <div className="card-actions justify-end"></div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Posts;
