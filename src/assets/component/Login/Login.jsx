import React, { use } from "react";
import BGImg from "../../Photos/wallpapersden.com_gaming-poster-of-horizon-call-of-the-mountain-4k_3840x2160.jpg";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../../provider/AuthProvider";

const Login = () => {
  const { Login } = use(AuthContext);
  const navigate = useNavigate();
  const Location = useLocation();

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    Login(email, password)
      .then((result) => {
        // eslint-disable-next-line no-unused-vars
        const user = result.user;
        // console.log(user);
        navigate(`${Location.state ? Location.state : "/"}`);
      })
      .catch((error) => {
        const Error = error.message;
        alert(Error);
      });
  };
  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${BGImg})` }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 w-full px-4">
        <div className="max-w-md mx-auto">
          <div
            className="p-8 rounded-2xl 
                              bg-white/5 backdrop-blur-xl 
                              border border-purple-500/20 
                              shadow-2xl"
          >
            <h1
              className="text-3xl font-bold text-center mb-6 
                               bg-gradient-to-r from-purple-400 to-pink-500 
                               bg-clip-text text-transparent"
            >
              Login
            </h1>

            <form className="space-y-4" onSubmit={handleLogin}>
              <div>
                <label className="text-gray-300 text-sm">Email</label>
                <input
                  type="email"
                  className="input input-bordered w-full bg-black/40 
                                 border-purple-500/20 focus:border-purple-500"
                  placeholder="Enter your email"
                  required
                  name="email"
                />
              </div>

              <div>
                <label className="text-gray-300 text-sm">Password</label>
                <input
                  type="password"
                  className="input input-bordered w-full bg-black/40 
                                 border-purple-500/20 focus:border-purple-500"
                  placeholder="Create a strong password"
                  required
                  name="password"
                />
              </div>

              <div className="text-right">
                <a className="text-sm text-purple-400 hover:text-pink-400 transition cursor-pointer">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className="btn w-full mt-4 
                               bg-gradient-to-r from-purple-600 to-pink-500 
                               border-none hover:scale-105 transition duration-300"
              >
                Login
              </button>
              <p>
                Don't have an Account?{" "}
                <Link to="/register" className="text-blue-500">
                  Register
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
