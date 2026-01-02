const sendCookie = (token) => {
  document.cookie = `accessToken=${token.accessToken}; max-age=${
    1 * 24 * 60 * 60
  }`;
  document.cookie = `refreshToken=${token.refreshToken}; max-age=${
    365 * 24 * 60 * 60
  }`;
};

const getCookie = (tokenName) => {
  if (!document.cookie) return null;

  const token = document.cookie
    .split(";")
    .find((item) => item.trim().startsWith(`${tokenName}=`));

  if (!token) return null;

  return token.trim().split("=")[1];
};

export { sendCookie, getCookie };
