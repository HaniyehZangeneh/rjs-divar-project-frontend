import { api } from "../config/api";

const getNewToken = async (refreshToken) => {
  if (!refreshToken) return;

  try {
    const response = await api.post("/auth/check-refresh-token", {
      refreshToken,
    });
    return { response };
  } catch (error) {
    return { error };
  }
};

export { getNewToken };
