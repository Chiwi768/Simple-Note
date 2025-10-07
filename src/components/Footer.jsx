export default function Footer() {
  return (
    <footer className="bg-[#1f2123] pt-6.5 pb-3.5">
      <div className="footerWrapper max-w-[1050px] mx-auto px-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 text-center">
        <a className="text-white cursor-pointer hover:text-[#8c8f94] transition duration-200">
          Contact Us
        </a>
        <a className="text-white cursor-pointer hover:text-[#8c8f94] transition duration-200">
          Help
        </a>
        <a className="text-white cursor-pointer hover:text-[#8c8f94] transition duration-200">
          Blog
        </a>
        <a className="text-white cursor-pointer hover:text-[#8c8f94] transition duration-200">
          Developers
        </a>
        <a className="text-white cursor-pointer hover:text-[#8c8f94] transition duration-200">
          Terms & Conditions
        </a>
        <a className="text-white cursor-pointer hover:text-[#8c8f94] transition duration-200">
          Privacy
        </a>
        <a className="text-white cursor-pointer hover:text-[#8c8f94] transition duration-200">
          Press
        </a>
        <a className="text-white cursor-pointer hover:text-[#8c8f94] transition duration-200">
          Privacy Notice for California Users
        </a>

        <p className="text-white w-full text-center mt-2 sm:mt-0">
          © Automattic
        </p>
      </div>
    </footer>
  );
}

