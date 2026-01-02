import styles from "./SideBar.module.css";

function SideBar({ categories, setSelectedCategory }) {
  const list = categories?.response?.data || [];

  return (
    <div className={styles.container}>
      <h3>دسته‌ها</h3>

      <ul className={styles.sidebar}>
        {list.map((category) => (
          <li
            key={category._id}
            onClick={() =>
              setSelectedCategory(
                category.slug === "all" ? "all" : category._id
              )
            }
          >
            <img src={`${category.icon}.svg`} alt={category.name} />
            <p>{category.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SideBar;
