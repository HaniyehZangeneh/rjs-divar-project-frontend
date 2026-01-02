import { Link } from "react-router-dom";
import styles from "./Main.module.css";

function Main({ allPosts, selectedCategory }) {
  const posts = allPosts?.response?.data?.posts || [];

  const filteredPosts =
    selectedCategory === "all"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  return (
    <div className={styles.container}>
      {filteredPosts.map((post) => (
        <div key={post._id} className={styles.main}>
          <div className={styles.info}>
            <h4>{post.options.title}</h4>
            <div>
              <p>{post.options.city}</p>
              <span>{post.amount.toLocaleString("fa-IR")} تومان</span>
            </div>
          </div>
          <Link to={`/post/${post._id}`}>
            <img
              src={`${import.meta.env.VITE_BASE_URL}/${post.images[0]}`}
              alt={post.options.title}
            />
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Main;
