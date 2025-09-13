import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Header from "./Header";
import Navbar from "./Navbar";
import { UserContextProvider } from "../context/userContext.jsx";
import { AuthContext } from "../context/AuthContext.jsx";

export default function MainLayout() {
  const {token}=useContext(AuthContext);

  return (
    <div>
      {token ? (
        <UserContextProvider>
          <div className="mx-10 my-2 bg-gray-50">
            <Header />
            <div className="flex gap-4 p-2">
              <div className="w-[250px] bg-white h-screen">
                <Navbar />
              </div>
              <div className="flex-1 bg-white shadow-md p-6">
                <Outlet />
              </div>
            </div>
          </div>
        </UserContextProvider>
      ) : (
        <Navigate to="/login" replace />
      )}
    </div>
  );
}
