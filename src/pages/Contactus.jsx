import React from "react";
import Footer from "../components/Footer"

const Contactus = () => {
  return (
    <div>
      <section className="hero bg-[#1f2123] text-center pb-10.5 ">
        <div className="hero-wrapper w-[600px] m-auto pt-14">
          <h1 className="p-text text-[48px] font-medium leading-15">
            Contact Us
          </h1>
          <p className="p-text my-5.5 text-[18px] text-left leading-7">
            Need help with Simplenote? Check out our <span className="text-[#3361cc] underline cursor-pointer">Help</span> page for frequently
            asked questions. If you can’t find an answer there, please post your
            question on our forums at <span className="text-[#3361cc] underline cursor-pointer">forums.simplenote.com</span> for further
            assistance.
          </p>
          <button className="bg-[#3361cc] hover:bg-[#254aa3] text-white px-4 py-2.5 border-none rounded cursor-pointer transition-colors duration-300 ease-in-out hover:scale-[1.02]">
            Sign up now
          </button>
        </div>
      </section>

      <Footer/>
    </div>
  );
};

export default Contactus;
