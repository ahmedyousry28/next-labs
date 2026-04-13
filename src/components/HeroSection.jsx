import { PlusIcon } from "@heroicons/react/16/solid";
import Link from "next/link";
import React from "react";

const HeroSection = () => {
  return (
    <div
      className="hero min-h-[calc(100vh-72px)] "
      style={{
        backgroundImage:
          "url(https://media.istockphoto.com/id/478719701/photo/open-diary-book-old-accessories-and-postcards.jpg?s=612x612&w=0&k=20&c=kyqHTTU7W5w3vGEhfGSEI5fbzcAivMfvx_H7cGCpvjo=)",
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-2xl">
          <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
          <p className="mb-5 text-xl">
            Discover insights, stories, and ideas that inspire. Explore our
            latest blog posts covering web development, design, and modern tech
            to help you grow your skills and stay ahead.
          </p>
          <Link href="/posts/create" className="btn btn-primary">
            <PlusIcon className="size-6" />
            Add Your Post
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
