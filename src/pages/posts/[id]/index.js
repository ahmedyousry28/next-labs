import PostCard from "@/components/PostCard";
import { connect } from "@/lib/connect";
import Post from "@/models";
const Index = ({ postData }) => {
  return <PostCard postData={postData} />;
};

export default Index;

export async function getServerSideProps(content) {
  const { id } = content.params;
  await connect();
  let singlePost = await Post.findById(id);
  singlePost = JSON.parse(JSON.stringify(singlePost));

  return {
    props: {
      postData: singlePost,
    },
  };
}
