api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || "";
    const isAuthCall =
      url.includes("auth/login") || url.includes("auth/register");
    const path = typeof window !== "undefined" ? window.location.pathname : "";
    const isAuthPage = path === "/login" || path === "/register";
    const hadToken = Boolean(localStorage.getItem("token"));

    if (status === 401 && !isAuthCall && !isAuthPage && hadToken) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);
