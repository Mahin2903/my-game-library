import React, { use } from "react";
import { Link, NavLink } from "react-router";
import logo from "../../Photos/Untitled.png";
import { AuthContext } from "../../../provider/AuthProvider";

const Navbar = () => {
  const { user, LogOut } = use(AuthContext);

  console.log(user);

  const handleLogOut = () => {
    LogOut()
      .then(() => {
        alert("Successfully Logged Out");
      })
      .catch((error) => {
        const Error = error.message;
        alert(Error);
      });
  };
  const list = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/games">All Games</NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar sticky top-0 z-50 backdrop-blur-lg bg-transparent  bg-base-100 shadow-sm ">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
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
            className="menu menu-sm dropdown-content mt-3 w-52 p-2 shadow bg-base-100 rounded-box z-10"
          >
            {list}
          </ul>
        </div>

        <Link to="/">
          <img className="w-[80px] h-[80px]" src={logo} alt="" />
        </Link>
      </div>

      {/* CENTER DESKTOP */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{list}</ul>
      </div>

      {/* RIGHT */}
      <div className="navbar-end gap-2">
        <div> {user && user.displayName}</div>
      
          {user?.photoURL && (
            <img
              src={user.photoURL}
              alt="profile"
              className="w-10 h-10 rounded-full"
            />
          )}
        

        <Link to="register">
          {" "}
          <button className="btn px-6 py-3 rounded-xl border border-purple-500 hover:bg-purple-600 transition-all duration-100">
            Register
          </button>
        </Link>

        {user ? (
          <button
            onClick={handleLogOut}
            className="btn rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 border-0"
          >
            LogOut
          </button>
        ) : (
          <Link to="login">
            <button className="btn rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 border-0">
              Login
            </button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
