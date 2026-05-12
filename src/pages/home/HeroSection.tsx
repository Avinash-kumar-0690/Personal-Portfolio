import myResume from "../../assets/avinash-resume.pdf"

const HeroSection = () => {
  return (
    <>
      <section
        id="hero"
        className="hero-section w-full sm:w-11/12 rounded-3xl pl-8 pt-5 bg-[#020108]"
      >
        <div className="nebula-top"></div>

        <div className="flex flex-col  md:flex-row  lg:grid lg:grid-cols-2 items-center pl-2 lg:pl-15">



          {/* TEXT */}
          <div className="flex flex-col items-center  justify-center gap-10 order-2 md:order-1 ">

            <div className="flex-1 space-y-5 text-center md:text-left">
              <h1 className="text-2xl sm:text-3xl  md:4xl xl:text-5xl font-bold leading-tight">
                Hello I'm <br />
                <span className="text-blue-700">
                  Avinash Kumar Bind
                </span>
              </h1>

              <p className="text-gray-400 max-w-md">
                I build scalable frontend systems with clean architecture
                and efficient data flow using modern React tools.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 w-full max-w-md">
                <a
                  href="#projects"
                  className="flex items-center justify-center px-4 sm:px-5 py-3 
    bg-blue-600 text-white rounded-lg hover:bg-blue-700 
    transition text-sm sm:text-base lg:text-lg font-medium"
                >
                  View Projects
                </a>

                <a
                  href={myResume}
                  download
                  className="flex items-center justify-center px-4 sm:px-5 py-3 
    border border-gray-500 rounded-lg hover:bg-gray-800 
    transition text-sm sm:text-base lg:text-lg font-medium"
                >
                  Download Resume
                </a>
              </div>
</div>
            </div>
            {/* IMAGE */}
            <div className="heroImg w-full order-1 md:order-2  ">
              <img
                src="./Portrait of a young man in red.png"
                alt="This is Hero Img"
                className="heroImg"
              />
            </div>
          </div>
      </section>
    </>
  );
};

export default HeroSection;