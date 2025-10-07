import React from "react";
import { Link } from "react-router-dom";

const LoginPage = () => {
  return (
    <div>
      <section className="h-screen flex items-center justify-center bg-[#1f2123] text-center">
        <div className="login-wrapper flex flex-col justify-center">
          <div className="flex align-center justify-center mb-4">
            <img className="w-25 h-25 object-cover" src="/logo.png" />
          </div>

          <h1 className="text-white text-3xl ">Log in</h1>

          <form className="flex flex-col gap-4.5 mt-10">
            <input
              type="email"
              className="rounded-sm border-[#a7aaaD] border px-4 py-2 text-white focus:border-blue-500 focus:outline-none
              focus:ring-1 focus:ring-[#618df2]"
              placeholder="Email"
            />

            <button className="bg-[#618DF2] px-20 py-2 rounded-sm text-white font-normal cursor-pointer">
              Log in with email
            </button>

            <p className="text-[#a7aaaD] text-center w-[240px] m-auto">
              We'll email you a code to log in, or you can{" "}
              <span className="text-[#618DF2] cursor-pointer">
                log in manually
              </span>
            </p>

            <div className="or flex items-center justify-center">
              <span className="w-38 h-0.5 bg-white"></span>
              <p className="italic text-[#a7aaaD] px-4">Or</p>
              <span className="w-38 h-0.5 bg-white"></span>
            </div>

            <button className="bg-[#006088] px-20 py-2 rounded-sm text-white font-normal cursor-pointer">
              Log in with WordPress.com
            </button>

            <p className="text-white flex justify-center gap-1 ">
              Don't have an account? 
              <Link to="/SignUp" className="text-[#618df2] cursor-pointer">
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default LoginPage;
