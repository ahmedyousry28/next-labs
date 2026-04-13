import axios from "axios";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import CustomInput from "./CustomInput";

const Create = () => {
  const router = useRouter();
  const { id } = router.query;

  const mode = id && "edit";
  const [formData, setFormData] = useState({
    title: "",
    body: "",
    tags: [],
  });
  useEffect(() => {
    if (id && id !== "create") {
      const getPost = async () => {
        try {
          const { data } = await axios.get(
            `http://localhost:3000/api/posts/${id}`,
          );
          setFormData({
            title: data.title || "",
            body: data.body || "",
            tags: data.tags.join(" ") || "",
          });
        } catch (error) {
          console.log(error);
        }
      };
      getPost();
    }
  }, [id]);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === "create") {
      AddPost();
    } else {
      EditPost();
    }
  };
  const AddPost = async () => {
    const productToSend = {
      title: formData.title,
      body: formData.body,
      tags: formData.tags.split(" "),
    };
    try {
      await axios.post("http://localhost:3000/api/posts", productToSend);
      toast.success("post added successfully !");
      router.replace("/posts");
    } catch (error) {
      console.log(error);
    }
  };
  const EditPost = async () => {
    const productToSend = {
      title: formData.title,
      body: formData.body,
      tags: formData.tags.split(" "),
    };
    try {
      await axios.put(`http://localhost:3000/api/posts/${id}`, productToSend);
      toast.success("post updated successfully !");
      router.replace("/posts");
    } catch (error) {
      console.log(error);
    }
  };
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  return (
    <div className="h-[calc(100vh-72px)] flex items-center justify-center mx-4">
      <form
        onSubmit={(e) => handleSubmit(e)}
        className="card bg-blue-100 text-primary-content w-2xl p-6"
      >
        <CustomInput
          name={"title"}
          labelTitle={"title"}
          value={formData.title}
          handleChange={handleChange}
        />
        <CustomInput
          name={"body"}
          labelTitle={"description"}
          value={formData.body}
          handleChange={handleChange}
        />
        <CustomInput
          name={"tags"}
          labelTitle={"tags"}
          value={formData.tags}
          handleChange={handleChange}
        />

        <button className="btn text-white bg-blue-500">
          {mode ? "Update" : "Add"}
        </button>
      </form>
    </div>
  );
};

export default Create;
