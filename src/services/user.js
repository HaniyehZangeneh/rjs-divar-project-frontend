import { api } from "../config/api";

const getProfile = async () => {
  try {
    const response = await api.get("/user/whoami");
    return { response };
  } catch (error) {
    return null;
  }
};

export { getProfile };
