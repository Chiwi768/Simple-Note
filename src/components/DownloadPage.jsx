export default function DownloadPage() {
  return (
    <section className="bg-[#1f2123] pt-8.5 pb-3.5">
      <h1 className="text-white text-center m-auto mt-5 mb-5 leading-15 text-5xl font-bold max-[420px]: px-10">
        Availaible on all your devices
      </h1>

      <p className="p-text my-2.5 text-lg text-center m-auto px-8 pb-4.5">
        Download Simplenote for any device and stay in sync - all the time,
        everywhere.
      </p>

      <div className="downloadPageWrapper m-auto mb-8 flex justify-center flex-wrap gap-6 w-full max-w-[420px]: px-0">
        <div className="border border-[#646970] w-full max-w-[350px]  rounded-lg flex items-center px-6 py-3 gap-4 bg-[#323436] max-[420px]:w-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 384 512"
            width="48"
            height="48"
            fill="white"
          >
            <path d="M318.7 268.6c-.3-60.7 49.5-89.8 51.8-91.3-28.3-41.3-72.4-47-88-47.6-37.4-3.8-72.9 22.1-91.8 22.1s-48-21.5-79-20.9c-40.6.6-78.1 23.6-99 59.9-42.4 73.5-10.8 182.1 30.4 241.7 20.1 29.2 44 61.9 75.5 60.7 30.3-1.2 41.7-19.6 78.3-19.6s46.3 19.6 79 19.1c32.7-.5 53.3-29.8 73.3-59.2 23.1-33.6 32.7-66.2 33-67.9-.7-.3-62.8-24.2-63.1-95.1zM259.7 92.2c16.5-20 27.6-47.8 24.5-75.6-23.7.9-52.4 15.8-69.2 35.8-15.2 17.5-28.5 45.5-25 72.2 26.5 2 53.7-13.4 69.7-32.4z" />
          </svg>

          <p className="text-white pr-[14px] text-[18px]">
            Download in the <span className="flex text-2xl">App Store</span>
          </p>
        </div>

        <div className="border border-[#646970] w-[350px] rounded-lg flex items-center px-6 py-3 gap-4 bg-[#323436]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="32"
            width="62"
            viewBox="0 0 280 640"
          >
            <path
              fill="#ffffff"
              d="M389.6 298.3L168.9 77L449.7 238.2L389.6 298.3zM111.3 64C98.3 70.8 89.6 83.2 89.6 99.3L89.6 540.6C89.6 556.7 98.3 569.1 111.3 575.9L367.9 319.9L111.3 64zM536.5 289.6L477.6 255.5L411.9 320L477.6 384.5L537.7 350.4C555.7 336.1 555.7 303.9 536.5 289.6zM168.9 563L449.7 401.8L389.6 341.7L168.9 563z"
            />
          </svg>
          <p className="text-white">
            Download in the <span className="flex text-2xl">Play Store</span>
          </p>
        </div>

        <div className="border border-[#646970] w-[350px] rounded-lg flex items-center px-6 py-3 gap-4 bg-[#323436]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 384 512"
            width="48"
            height="48"
            fill="white"
          >
            <path d="M318.7 268.6c-.3-60.7 49.5-89.8 51.8-91.3-28.3-41.3-72.4-47-88-47.6-37.4-3.8-72.9 22.1-91.8 22.1s-48-21.5-79-20.9c-40.6.6-78.1 23.6-99 59.9-42.4 73.5-10.8 182.1 30.4 241.7 20.1 29.2 44 61.9 75.5 60.7 30.3-1.2 41.7-19.6 78.3-19.6s46.3 19.6 79 19.1c32.7-.5 53.3-29.8 73.3-59.2 23.1-33.6 32.7-66.2 33-67.9-.7-.3-62.8-24.2-63.1-95.1zM259.7 92.2c16.5-20 27.6-47.8 24.5-75.6-23.7.9-52.4 15.8-69.2 35.8-15.2 17.5-28.5 45.5-25 72.2 26.5 2 53.7-13.4 69.7-32.4z" />
          </svg>

          <p className="text-white pr-[14px] text-[18px]">
            Download in the <span className="flex text-2xl">MacApp Store</span>
          </p>
        </div>

        <div className="border border-[#646970]  w-[350px] rounded-lg flex  items-center px-6 py-3 gap-4 bg-[#323436]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
            width="48"
            height="48"
            fill="white"
          >
            <path d="M0 93.7L183.6 72.4v163.1H0V93.7zm0 324.6l183.6 21.3V276.8H0v141.5zM204.8 70.1L448 39.8v195.7H204.8V70.1zM448 472.2l-243.2-30.3V276.8H448v195.4z" />
          </svg>

          <p className="text-white">
            Download in the <span className="flex text-2xl">Windows Store</span>
          </p>
        </div>
      </div>

      <a className="text-[#618df2] pt-5 border-b cursor-pointer block text-center w-fit m-auto">
        Other Downloads
      </a>
    </section>
  );
}
