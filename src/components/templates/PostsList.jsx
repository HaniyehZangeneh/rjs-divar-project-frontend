import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../../services/post";
import Loader from "../modules/Loader";
import DeletePost from "./DeletePost";
import styles from "./PostList.module.css";

function PostsList() {
  const { data, isPending, error } = useQuery({
    queryKey: ["get-posts"],
    queryFn: getPosts,
  });

  console.log("Get Posts", { data, isPending, error });

  if (isPending) return <Loader />;

  return (
    <div className={styles.posts}>
      <h3>آگهی های شما</h3>
      {data?.response?.data?.posts.map((post) => (
        <div key={post._id} className={styles.post}>
          {post.images?.length > 0 && (
            <img
              src={`${import.meta.env.VITE_BASE_URL}/${post.images[0]}`}
              alt={post.options.title}
            />
          )}
          <div>
            <p>{post.options.title}</p>
            <span>{post.options.content}</span>
          </div>
          <div>
            <p>{new Date(post.createdAt).toLocaleDateString("fa-IR")}</p>
            <span>{post.amount.toLocaleString("fa-IR")} تومان</span>
          </div>
          <DeletePost id={post._id} />
        </div>
      ))}
    </div>
  );
}

export default PostsList;
