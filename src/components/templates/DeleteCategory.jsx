import { useMutation, useQueryClient } from "@tanstack/react-query";
import styles from "./DeleteCategory.module.css";
import { deleteCategory } from "../../services/category";
import { toast } from "react-toastify";


function DeleteCategory({ id }) {
  const queryClinet = useQueryClient();
  const { mutate, data, error, isPending } = useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      queryClinet.invalidateQueries(["get-category"]);
      toast.success("دسته بندی با موفقیت حذف گردید", {
        position: "top-center",
      });
    },
  });

  console.log("Delete Category:", { data, error, isPending });

  const deleteCategoryHandler = () => {
    mutate(id);
  };

  return (
    <button onClick={deleteCategoryHandler} className={styles.deleteButton}>
      حذف دسته بندی
    </button>
  );
}

export default DeleteCategory;
