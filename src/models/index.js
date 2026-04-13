import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
  title: String,
  body: String,
  tags: [String],
});

const Post = mongoose.models.Post || mongoose.model("Post", PostSchema);
export default Post;
