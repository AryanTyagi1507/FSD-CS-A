import Header from "../components/Header";
import Footer from "../components/Footer";
import React from 'react'
import UserNav from "../components/UserNav";
import { Outlet } from "react-router-dom";

const UserDashboard = () => {
  return (
    <div>
    <Header />
    <UserNav />
    <Outlet />
    <Footer />
    </div>
  )
}

export default UserDashboard
