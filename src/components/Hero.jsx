export default function Hero() {
  return (
    <section className="max-w-[1050px] m-auto bg-[#1f2123] text-center pb-10.5 ">
      <div className="max-w-[90%] md:max-w-[600px] mx-auto pt-14">
        <h1 className="p-text text-4xl  sm:text-4xl sm: md:text-5xl lg:text-6xl font-semibold leading-snug break-words md:leading-14">
          The simplest way to keep notes
        </h1>

        <p className="p-text my-3.5 text-sm sm:text-base px-5 md:text-lg max-w-[90%] md:max-w-[600px] mx-auto leading-relaxed break-words">
          All your notes, synced on all your devices. Get Simplenote now for
          iOS, Android, Mac, Windows, Linux, or in your browser.
        </p>

        <button className="bg-[#3361cc] hover:bg-[#254aa3] text-white px-4 py-2.5 rounded cursor-pointer transition-transform duration-300 ease-in-out hover:scale-[1.02]">
          Sign up now
        </button>
      </div>
    </section>
  );
}
