import React from 'react'
import { Link } from 'react-router-dom'
const UserNav = () => {
  return (
    <div>
      <div className='navbar'>
      <Link to="/user">User Dashboard</Link>
      <Link to="/user/cart">View Cart</Link>
      <Link to="/user/order">Order</Link>
      <Link to="/user/login">Login</Link>
      <Link to="/user/profile">Profile</Link>
      <Link to="/user/logout">Logout</Link>
    </div>
    </div>
  )
}

export default UserNav
