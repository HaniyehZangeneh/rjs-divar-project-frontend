import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import PostDetails from "../pages/PostDetails";
import AuthPage from "../pages/AuthPage";
import DashboardPage from "../pages/DashboardPage";
import AdminPage from "../pages/AdminPage";
import PageNotFound from "../pages/404";
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../services/user";
import Loader from "../components/modules/Loader";

function Router() {
  const { data, isPending, error } = useQuery({
    queryKey: ["get-profile"],
    queryFn: getProfile,
  });

  if (isPending) return <Loader />;

  console.log({ data, isPending, error });

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/dashboard"
        element={data ? <DashboardPage /> : <Navigate to="/auth" />}
      />
      <Route
        path="/auth"
        element={data ? <Navigate to="/dashboard" /> : <AuthPage />}
      />
      <Route
        path="/admin"
        element={
          data && data?.response?.data.role === "ADMIN" ? (
            <AdminPage />
          ) : (
            <Navigate to="/" />
          )
        }
      />
      <Route path="/post/:id" element={<PostDetails />} />
      <Route path="/*" element={<PageNotFound />} />
    </Routes>
  );
}

export default Router;
