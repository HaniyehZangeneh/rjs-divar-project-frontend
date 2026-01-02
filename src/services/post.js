import { api } from "../config/api";

const getPosts = async () => {
  try {
    const response = await api.get("/post/my");
    return { response };
  } catch (error) {
    return { error };
  }
};

const deletePosts = async (id) => {
  try {
    const response = await api.delete(`/post/delete/${id}`);
    return { response };
  } catch (error) {
    return { error };
  }
};

const getAllPosts = async () => {
  try {
    const response = await api.get("");
    return { response };
  } catch (error) {
    return { error };
  }
};

const getEachPost = async (id) => {
  try {
    const response = await api.get(`/post/${id}`);
    return { response };
  } catch (error) {
    return { error };
  }
};

export { getPosts, deletePosts, getAllPosts, getEachPost };
