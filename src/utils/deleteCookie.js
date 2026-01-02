const deleteCookie = (token) => {
  document.cookie = `accessToken=; max-age=${0}`;
  document.cookie = `refreshToken=; max-age=${0}`;
};

export { deleteCookie };
