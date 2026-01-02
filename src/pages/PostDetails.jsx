import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getEachPost } from "../services/post";
import Loader from "../components/modules/Loader";
import styles from "./PostDetails.module.css";

function PostDetails() {
  const { id } = useParams();

  const { data, isPending, error } = useQuery({
    queryKey: ["get-each-post", id],
    queryFn: () => getEachPost(id),
  });

  console.log("Get Each Post By ID : ", { data, isPending, error });

  if (isPending) return <Loader />;

  const postDetails = data?.response?.data?.post;

  return (
    <div className={styles.postDetails}>
      <div className={styles.info}>
        <h3>{postDetails.options.title}</h3>
        <div>
          <p>{postDetails.options.city}</p>
          <p>{postDetails.amount.toLocaleString("fa-IR")} تومان</p>
          <span>
            {new Date(postDetails.createdAt).toLocaleDateString("fa-IR")}
          </span>
        </div>
      </div>
      <img
        src={`${import.meta.env.VITE_BASE_URL}/${postDetails.images[0]}`}
        alt={postDetails.options.title}
      />
    </div>
  );
}

export default PostDetails;
