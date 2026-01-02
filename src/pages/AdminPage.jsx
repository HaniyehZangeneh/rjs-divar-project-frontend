import CategoryList from "../components/templates/CategoryList";
import AddCategory from "../components/templates/AddCategory";

function AdminPage() {
  return (
    <div>
      <CategoryList />
      <AddCategory />
    </div>
  );
}

export default AdminPage;
