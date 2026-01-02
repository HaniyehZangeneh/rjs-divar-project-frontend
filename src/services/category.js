import { api } from "../config/api";

const createCategory = async (data) => {
  try {
    const response = await api.post("/category", data);
    return { response };
  } catch (error) {
    return { error };
  }
};

const getCategory = async () => {
  try {
    const response = await api.get("/category");
    return { response };
  } catch (error) {
    return { error };
  }
};

const deleteCategory = async (id) => {
  try {
    const response = await api.delete(`/category/${id}`);
    return { response };
  } catch (error) {
    return { error };
  }
};

export { createCategory, getCategory, deleteCategory };
