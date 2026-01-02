import { useQuery } from "@tanstack/react-query";
import { getCategory } from "../../services/category";
import styles from "./CategoryList.module.css";
import DeleteCategory from "./DeleteCategory";
import Loader from "../modules/Loader";

function CategoryList() {
  const { data, isPending, error } = useQuery({
    queryKey: ["get-category"],
    queryFn: getCategory,
  });

  if (isPending) return <Loader />;

  console.log("Get Category", { data, isPending, error });
  return (
    <div className={styles.categories}>
      {data?.response?.data.map((category) => (
        <div key={category._id} className={styles.category}>
          <div className={styles.info}>
            <img src={`${category.icon}.svg`} alt={category.name} />
            <p>{category.name}</p>
          </div>
          <DeleteCategory id={category._id} />
        </div>
      ))}
    </div>
  );
}

export default CategoryList;
