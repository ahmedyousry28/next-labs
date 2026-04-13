import { connect } from "@/lib/connect";
import Post from "@/models";

export default async function handleGet(req, res) {
  const { id } = req.query;
  try {
    await connect();
  } catch (error) {
    console.log(error);
  }

  if (req.method === "DELETE") {
    try {
      await Post.findByIdAndDelete(id);
      return res.status(200).json({ message: "Post deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete post" });
    }
  }
  if (req.method === "PUT") {
    try {
      await Post.findByIdAndUpdate(id, {
        title: req.body.title,
        body: req.body.body,
        tags: req.body.tags,
      });
      return res.status(200).json({ message: "Post Updated successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to Update post" });
    }
  }
  if (req.method === "GET") {
    try {
      const post = await Post.findById(id);
      if (!post) {
        return res.status(404).json({ error: "Post not found" });
      }
      res.status(200).json(post);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  }
}
