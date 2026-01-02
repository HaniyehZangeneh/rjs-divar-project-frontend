import SideBar from "../components/templates/SideBar";
import Main from "../components/templates/Main";
import { getCategory } from "../services/category";
import { getAllPosts } from "../services/post";
import Loader from "../components/modules/Loader";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: categories, isPending: loadingCategory } = useQuery({
    queryKey: ["get-category"],
    queryFn: getCategory,
  });

  const { data: allPosts, isPending: loadingAllPosts } = useQuery({
    queryKey: ["get-all-posts"],
    queryFn: getAllPosts,
  });

  console.log("All Categories", { categories });

  console.log("All Posts", { allPosts });

  return (
    <>
      {loadingCategory || loadingAllPosts ? (
        <Loader />
      ) : (
        <div style={{ display: "flex", margin: "50px 0 " }}>
          <SideBar
            categories={categories}
            setSelectedCategory={setSelectedCategory}
          />
          <Main allPosts={allPosts} selectedCategory={selectedCategory} />
        </div>
      )}
    </>
  );
}

export default HomePage;
