import myResume from "../../assets/My Resume.pdf"
const HeroSection = () => {
  return (
    <>
      <section id="hero" className="hero-section w-11/12 rounded-3xl pl-8 pt-5 bg-[#020108]">
        <div className="nebula-top"></div>
        <div className="grid grid-cols-[30%_70%] pl-15">

        <div className="flex flex-col md:flex-row items-center justify-between gap-10">

        {/* TEXT */}
        <div className="flex-1 space-y-5">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Hello I'm <br />
            <span className="text-blue-700">Avinash Kumar Bind</span>
          </h1>

          <p className="text-gray-400 max-w-md">
            I build scalable frontend systems with clean architecture and efficient data flow using modern React tools.
          </p>

          <div className="flex gap-4 pt-2">
            <a
              href="#projects"
              className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
              View Projects
            </a>

            <a
              href={myResume}
              download
              className="px-5 py-2 border border-gray-500 rounded-lg hover:bg-gray-800 transition"
              >
              Download Resume
            </a>
          </div>
        </div>
        </div>
        <div className=" heroImg w-full">
          <img src="./Portrait of a young man in red.png" alt="This is Hero Img" className="heroImg" width="200" height="200" />
        </div>
              </div>
      </section>
    </>
  );
};

export default HeroSection;
