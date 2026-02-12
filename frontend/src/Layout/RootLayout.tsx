import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { UserProvider } from "../Context/useAuth";
import Navbar from "../Components/Navbar/Navbar";

const RootLayout = () => {
  return (
    <UserProvider>
      <Navbar />
      <Outlet />
      <ToastContainer position="top-right" autoClose={3000} />
    </UserProvider>
  );
};

export default RootLayout;
