import React from "react";
import { Link } from "react-router-dom";

const SignUp = () => {
  return (
    <div>
      <section className="h-screen flex items-center justify-center text-center pb-10.5">
        <div className="login-wrapper flex flex-col justify-center w-[320px] ">
          <div className="flex align-center justify-center mb-4">
            <img className="w-25 h-25 object-cover " src="/logo.png" />
          </div>

          <h1 className="text-white text-3xl ">Sign up</h1>

          <form className="flex flex-col gap-4.5 mt-12">
            <input
              type="email"
              className="rounded-sm border-[#50575e] border px-4 py-2 text-white focus:border-blue-500 focus:outline-none
         focus:ring-1 focus:ring-[#618df2]"
              placeholder="Email"
            />

            <button className="bg-[#618DF2] px-20 py-2 rounded-sm text-white font-normal cursor-pointer">
              Sign Up
            </button>

            <p className="text-[#50575e] text-center w-[240px] m-auto">
              By creating an account you agree to our{" "}
              <span className="text-[#3361ac] cursor-pointer">
                Terms of Service
              </span>
              .
            </p>

            <p className="text-white">
              Already have an account?{" "}
              <Link to="/LoginPage" className="text-[#618df2] cursor-pointer">
                Log in
              </Link>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default SignUp;
