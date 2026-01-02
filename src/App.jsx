import Layout from "./Layout/Layout";
import Router from "./router/Router";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <Layout>
      <div style={{ minHeight: "100vh" }}>
        <Router />
        <ToastContainer position="top-center" />
      </div>
    </Layout>
  );
}

export default App;
