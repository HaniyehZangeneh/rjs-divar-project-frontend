import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePosts } from "../../services/post";
import { toast } from "react-toastify";
import styles from "./DeletePost.module.css";

function DeletePost({ id }) {
  const queryClinet = useQueryClient();

  const { mutate, data, isPending, error } = useMutation({
    mutationFn: deletePosts,
    onSuccess: () => {
      queryClinet.invalidateQueries(["get-posts"]);
      toast.success("آگهی با موفقیت حذف شد", {
        position: "top-center",
      });
    },
  });

  console.log("Delete Post", { data, isPending, error });

  const deletePostHandler = () => {
    mutate(id);
  };

  return (
    <button onClick={deletePostHandler} className={styles.deletePostButon}>
      حذف آگهی
    </button>
  );
}

export default DeletePost;
