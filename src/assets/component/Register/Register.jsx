import React, { use } from "react";
import BGImg from "../../Photos/wallpapersden.com_gaming-poster-of-horizon-call-of-the-mountain-4k_3840x2160.jpg";
import { Link } from "react-router";
import { AuthContext } from "../../../provider/AuthProvider";

const Register = () => {
  const { CreateUser, setUser, updateUser } = use(AuthContext);

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photo = form.URL.value;
    const password = form.password.value;

    if (password.length < 6)
      return alert("Password must be at least 6 characters");
    if (!/[A-Z]/.test(password))
      return alert("Must include an uppercase letter");
    if (!/[a-z]/.test(password))
      return alert("Must include a lowercase letter");

    CreateUser(email, password)
      .then((result) => {
        const user = result.user;
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
          })
          .catch((error) => {
            console.log(error);
            setUser(user);
          });
        form.reset();
      })
      .catch((error) => {
        const errorMessage = error.message;
        alert(errorMessage);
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
              Create Account
            </h1>

            <form className="space-y-4" onSubmit={handleRegister}>
              <div>
                <label className="text-gray-300 text-sm">Name</label>
                <input
                  type="text"
                  className="input input-bordered w-full bg-black/40 
                             border-purple-500/20 focus:border-purple-500"
                  placeholder="Enter your full name"
                  required
                  name="name"
                />
              </div>

              <div>
                <label className="text-gray-300 text-sm">Image URL</label>
                <input
                  type="text"
                  className="input input-bordered w-full bg-black/40 
                             border-purple-500/20 focus:border-purple-500"
                  placeholder="Provide your image URL"
                  required
                  name="URL"
                />
              </div>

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
                Register
              </button>

              <p>
                Already have an Account?{" "}
                <Link to="/login" className="text-blue-500">
                  Login
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
