import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

// The pages
import Contactus from "../src/pages/Contactus";
import Help from "../src/pages/Help";
import SupportForum from "../src/pages/Supportforum";
import Blog from "../src/pages/Blog";
import Home from "./components/Home";

// The components
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import SignUp from "./pages/SignUp";

const App = () => {
  const location = useLocation();

  const hideNavbarRoutes = ["/loginPage", "/SignUp"];
  return (
    <>
      {!hideNavbarRoutes.includes(location.pathname) && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contactUs" element={<Contactus />} />
        <Route path="/help" element={<Help />} />
        <Route path="supportForum" element={<SupportForum />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/loginPage" element={<LoginPage />} />
        <Route path="/SignUp" element={<SignUp />} />
      </Routes>
    </>
  );
};

export default App;
