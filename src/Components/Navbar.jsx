import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const links = [
    { name: "Home", path: "/" },
    { name: "Books", path: "/books" },
    { name: "Bookmark", path: "/bookmark" },
  ];

  const handleLogout = () => {
    console.log("user log")
    logOut().then(()=>{
      toast("you logout SuccessFully")
    }).catch((error)=>{
      console.log(error)
    });
  };

  return (
    <div className="navbar px-4 md:px-8 container mx-auto">
      {/* Left side (Brand + mobile menu) */}
      <div className="navbar-start">
        {/* Mobile Dropdown */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow z-10"
          >
            {links.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    isActive
                      ? "font-semibold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent"
                      : "font-medium text-gray-700 hover:text-[#632EE3]"
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Brand Name */}
        <NavLink
          to="/"
          className="lg:text-2xl font-bold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent"
        >
          E-Books Online
        </NavLink>
      </div>

      {/* Center Nav Links (Desktop) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu-horizontal px-1 gap-4">
          {links.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive
                    ? "bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent font-bold underline"
                    : "font-medium text-gray-700 hover:text-[#632EE3] transition"
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Right side (User Info / Auth Buttons) */}
      <div className="navbar-end flex items-center gap-3">
        {user ? (
          <>
            <span className="text-gray-700 font-medium hidden sm:block">
              {user.email}
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg border border-[#632EE3] text-[#632EE3] font-semibold hover:bg-[#632EE3] hover:text-white transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink
              to="/login"
              className="px-4 py-2 rounded-lg border border-[#632EE3] text-[#632EE3] font-semibold hover:bg-[#632EE3] hover:text-white transition"
            >
              Login
            </NavLink>
            <NavLink
              to="/signup"
              className="px-4 py-2 rounded-lg bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white font-semibold hover:opacity-90 transition"
            >
              Signup
            </NavLink>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
