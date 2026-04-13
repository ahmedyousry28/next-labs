import axios from "axios";
import { useRouter } from "next/router";
import Delete from "./svgs/Delete";
import Edit from "./svgs/Edit";
import Arrow from "./svgs/Arrow";
import Link from "next/link";

const PostCard = ({ postData }) => {
  const router = useRouter();
  const { _id, title, body, tags } = postData;
  const handleDelete = async () => {
    try {
      const { data } = await axios.delete(`/api/posts/${_id}`);
      router.back();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="h-[calc(100vh-72px)] flex items-center justify-center mx-4">
      <button onClick={() => router.back()}>
        <Arrow />
      </button>

      <div className="card bg-blue-500 text-primary-content w-3xl">
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <p>{body}</p>
          <div>
            {tags.map((tag) => (
              <span key={tag} className="text-base">
                #{tag}{" "}
              </span>
            ))}
          </div>
          <div className="card-actions justify-end">
            <Link href={`/posts/create?id=${_id}`} className="btn">
              <Edit />
            </Link>
            <button className="btn" onClick={handleDelete}>
              <Delete />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
