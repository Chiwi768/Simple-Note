export default function Feautres() {
  return (
    <>
      <section className="bg-[#1f2123] pt-8 pb-12">
        <h1 className="text-white text-center mx-auto mb-8 max-w-[90%] leading-tight text-3xl font-bold max-[420px]:text-2xl break-words">
          Comprehensive underneath, simple on the surface
        </h1>

        {/* First Row */}
        <div className="wrapper max-w-[950px] mx-auto px-4 mb-8 flex flex-wrap items-start justify-center gap-8">
          <div className="wrap-1 max-w-[270px] w-full sm:w-auto text-center sm:text-left">
            <h4 className="text-white font-medium text-lg flex flex-col sm:flex-row items-center sm:justify-start gap-3">
              <img
                src="https://simplenote.com/wp-content/uploads/2020/07/ic_cloud-sync.png?w=72"
                width={32}
                className="mb-3 sm:mb-0"
              />
              Use it everywhere
            </h4>
            <p className="text-[#c3c4c7]">
              Notes stay updated across all your devices, automatically and in
              real time. There's no “sync” button: It just works.
            </p>
          </div>

          <div className="wrap-2 max-w-[270px] w-full sm:w-auto text-center sm:text-left">
            <h4 className="text-white font-medium text-lg flex flex-col sm:flex-row items-center sm:justify-start gap-3">
              <img
                src="https://simplenote.com/wp-content/uploads/2020/07/ic_tags.png?w=72"
                width={32}
                className="mb-3 sm:mb-0"
              />
              Stay organized
            </h4>
            <p className="text-[#c3c4c7]">
              Add tags to find notes quickly with instant searching.
            </p>
          </div>

          <div className="wrap-3 max-w-[270px] w-full sm:w-auto text-center sm:text-left">
            <h4 className="text-white font-medium text-lg flex flex-col sm:flex-row items-center sm:justify-start gap-3">
              <img
                src="https://simplenote.com/wp-content/uploads/2020/07/ic_collaborate.png?w=72"
                width={32}
                className="mb-3 sm:mb-0"
              />
              Work together
            </h4>
            <p className="text-[#c3c4c7]">
              Share a to-do list, post some instructions, or publish your notes
              online.
            </p>
          </div>
        </div>

        {/* ✅ Second Row */}
        <div className="wrapper1 max-w-[950px] mx-auto px-4 flex flex-wrap justify-center items-start gap-8 border-b border-[#363839] pb-12">
          <div className="wrap-1 max-w-[270px] w-full sm:w-auto text-center sm:text-left">
            <h4 className="text-white font-medium text-lg flex flex-col sm:flex-row items-center sm:justify-start gap-3">
              <img
                src="https://simplenote.com/wp-content/uploads/2020/07/ic_history.png?w=72"
                width={32}
                className="mb-3 sm:mb-0"
              />
              Go back in time
            </h4>
            <p className="text-[#c3c4c7]">
              Notes are backed up with every change, so you can see what you
              noted last week or last month.
            </p>
          </div>

          <div className="wrap-2 max-w-[270px] w-full sm:w-auto text-center sm:text-left">
            <h4 className="text-white font-medium text-lg flex flex-col sm:flex-row items-center sm:justify-start gap-3">
              <img
                src="https://simplenote.com/wp-content/uploads/2020/07/ic_notes.png?w=72"
                width={32}
                className="mb-3 sm:mb-0"
              />
              Markdown support
            </h4>
            <p className="text-[#c3c4c7]">
              Write, preview, and publish your notes in Markdown format.
            </p>
          </div>

          <div className="wrap-3 max-w-[270px] w-full sm:w-auto text-center sm:text-left">
            <h4 className="text-white font-medium text-lg flex flex-col sm:flex-row items-center sm:justify-start gap-3">
              <img
                src="https://simplenote.com/wp-content/uploads/2020/07/ic_info.png?w=72"
                width={32}
                className="mb-3 sm:mb-0"
              />
              It's free
            </h4>
            <p className="text-[#c3c4c7]">
              Apps, backups, syncing, sharing — it's all completely free.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#1f2123] pt-3.5 pb-3.5">
        <h1 className="text-white text-center m-auto mt-5 mb-8 leading-15 text-5xl font-bold sm:text-3xl px-10 ">
          What people are saying
        </h1>

        <div className="wrapper1 max-w-[950px] m-auto flex justify-betweenn gap-5 border-b border-[#363839] pb-8 sm: flex-wrap px-12">
          <div class="flex items-start ">
            <div class="border-l-6 border-[#3a3c3e] pl-4">
              <div class="flex flex-col">
                <span class="text-lg text-white font-semibold mb-3 w-[260px]">
                  If you're not using Simplenote, you're missing out.
                </span>
                <span class="text-base text-[#8c8f94] italic">TechCrunch</span>
              </div>
            </div>
          </div>

          <div class="flex items-start">
            <div class="border-l-6 border-[#3a3c3e] pl-4">
              <div class="flex flex-col">
                <span class="text-lg text-white font-semibold mb-3">
                  If you're looking for a cross-platform note-taking tool with
                  just enough frills, it's hard to look beyond Simplenote.
                </span>
                <span class="text-base text-[#8c8f94] italic">MacWorld</span>
              </div>
            </div>
          </div>

          <div class="flex items-start">
            <div class="border-l-6 border-[#3a3c3e] pl-4">
              <div class="flex flex-col">
                <span class="text-lg text-white font-semibold mb-3">
                  If you want a truly distraction-free environment then you
                  can't do better than Simplenote for your note-taking needs.
                </span>
                <span class="text-base text-[#8c8f94] italic">Zapier</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
