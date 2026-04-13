import { connect } from "@/lib/connect";
import Post from "@/models";

export default async function handleGet(req, res) {
  await connect();
  if (req.method === "GET") {
    const Posts = await Post.find();
    return res.status(200).json(Posts);
  }
  if (req.method === "POST") {
    try {
      await Post.insertOne({
        title: req.body.title,
        body: req.body.body,
        tags: req.body.tags,
      });
      return res.status(200).json({ message: "Post created successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to create post" });
    }
  }
}
