import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { UserContext } from "../context/UserContext.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isLoggedIn, setIsLoggedIn, setStoredUser, storedUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    setStoredUser(null);
    localStorage.removeItem("user");
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    ` text-xl cursor-pointer transition-colors duration-200 hover:text-black ${
      isActive ? "text-black font-semibold" : "text-gray-700"
    }`;

  return (
    <nav className="w-full bg-white/95 backdrop-blur-md shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 h-[80px]">
        <NavLink to="/" className="text-3xl font-bold text-black">
          Tailor Connect
        </NavLink>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center space-x-8 xl:space-x-10 text-base xl:text-lg font-medium text-gray-700">
          <li>
            <NavLink to="/" className={linkClass}>Home</NavLink>
          </li>

          <li>
            <NavLink to="/products" className={linkClass}>Products</NavLink>
          </li>

          <li>
            <NavLink to="/fabrics" className={linkClass}>Fabrics</NavLink>
          </li>

          <li>
            <NavLink to="/tailors" className={linkClass}>Nearby Tailors</NavLink>
          </li>

          <li>
            {isLoggedIn ? (
              <div className="flex items-center space-x-3 xl:space-x-4">
                <span className="text-gray-700 text-sm xl:text-lg">
                  Welcome, {storedUser?.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-red-600 hover:text-red-800 transition-colors text-sm xl:text-base"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex space-x-2 xl:space-x-4">
                <NavLink
                  to="/login"
                  className="bg-black text-white px-4 xl:px-6 py-2 rounded-full font-semibold hover:bg-gray-800 transition-colors text-sm xl:text-base"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/signup"
                  className="border-2 border-black text-black px-4 xl:px-6 py-2 rounded-full font-semibold hover:bg-black hover:text-white transition-colors text-sm xl:text-base"
                >
                  Sign Up
                </NavLink>
              </div>
            )}
          </li>

          {/* Cart only if logged in */}
          {isLoggedIn && (
            <li>
              <NavLink to="/cart" className={linkClass}>
                <FaShoppingCart className="text-xl xl:text-2xl" />
              </NavLink>
            </li>
          )}
        </ul>

        {/* Tablet Menu (md to lg) */}
        <div className="hidden md:flex lg:hidden items-center space-x-4">
          {isLoggedIn ? (
            <div className="flex items-center space-x-2">
              <span className="text-gray-700 text-sm">
                Hi, {storedUser?.name}
              </span>
              <button
                onClick={handleLogout}
                className="text-red-600 hover:text-red-800 transition-colors text-sm"
              >
                Logout
              </button>
              <NavLink to="/cart" className="text-gray-700 hover:text-black">
                <FaShoppingCart className="text-xl" />
              </NavLink>
            </div>
          ) : (
            <div className="flex space-x-2">
              <NavLink
                to="/login"
                className="bg-black text-white px-3 py-1.5 rounded-full font-semibold hover:bg-gray-800 transition-colors text-sm"
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className="border-2 border-black text-black px-3 py-1.5 rounded-full font-semibold hover:bg-black hover:text-white transition-colors text-sm"
              >
                Sign Up
              </NavLink>
            </div>
          )}
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-3xl text-gray-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white shadow-lg py-4 px-6 space-y-4 text-base font-medium text-gray-700">
          <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>Home</NavLink>

          <NavLink to="/products" className={linkClass} onClick={() => setOpen(false)}>Products</NavLink>

          <NavLink to="/fabrics" className={linkClass} onClick={() => setOpen(false)}>Fabrics</NavLink>

          <NavLink to="/tailors" className={linkClass} onClick={() => setOpen(false)}>Nearby Tailors</NavLink>

          {isLoggedIn ? (
            <div className="flex flex-col space-y-2 pt-2 border-t border-gray-200">
              <span className="text-gray-700 text-base">
                Welcome, {storedUser?.name}
              </span>
              <button
                onClick={() => {
                  handleLogout();
                  setOpen(false);
                }}
                className="text-red-600 hover:text-red-800 transition-colors text-left"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex flex-col space-y-3 pt-2 border-t border-gray-200">
              <NavLink
                to="/login"
                className="bg-black text-white px-6 py-2 rounded-full font-semibold hover:bg-gray-800 transition-colors text-center"
                onClick={() => setOpen(false)}
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className="border-2 border-black text-black px-6 py-2 rounded-full font-semibold hover:bg-black hover:text-white transition-colors text-center"
                onClick={() => setOpen(false)}
              >
                Sign Up
              </NavLink>
            </div>
          )}

          {isLoggedIn && (
            <div className="pt-2 border-t border-gray-200">
              <NavLink to="/cart" className={linkClass} onClick={() => setOpen(false)}>
                <div className="flex items-center space-x-2">
                  <FaShoppingCart className="text-xl" />
                  <span>Cart</span>
                </div>
              </NavLink>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
