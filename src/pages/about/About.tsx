import { Link } from "react-router";

const About = () => {
  return (
    <section
      id="about"
      className="  px-6 md:px-12 py-14
      rounded-3xl
      bg-[#030105]/60
       w-full sm:w-11/12
      backdrop-blur-xl
      border border-purple-500/20
      shadow-xl shadow-purple-900/20 drop-shadow-fuchsia-100"

    >

      {/* Heading */}
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white flex items-center gap-3">
          <i className="fas fa-user text-purple-400"></i>
          About Me
        </h2>

        <hr className="w-24 h-0.5 bg-purple-500 border-none mt-4" />
      </div>

      <div className="grid md:grid-cols-2 gap-12">

        {/* Left Side */}
        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">

          <p>
            My name is <span className="text-white font-semibold">Avinash Kumar Bind</span>.
            I am a self-taught <span className="text-purple-400 font-semibold">Frontend Developer </span>
            focused on building modern web applications using the
            <span className="text-white font-semibold"> React ecosystem</span>.
          </p>

          <p>
            I started learning web development using free resources like
            YouTube, open documentation, and developer communities.
            Instead of relying only on theory, I focused on building
            real projects to understand how production web applications work.
          </p>

          <p>
            My main stack includes
            <span className="text-white font-semibold"> React and TypeScript</span>.
            I regularly use tools like
            <span className="text-purple-400 font-semibold">
              {" "}React Router, Redux Toolkit, TanStack Query, and Tailwind CSS
            </span>{" "}
            to build scalable and maintainable frontend applications.
          </p>

          <p>
            Building real projects has been the main way I improved my skills.
            Through these projects I practiced API integration, state
            management, component architecture, and responsive UI design.
          </p>
          <Link
              to="/projects"
              className="inline-block mt-4 px-6 py-3 rounded-lg
              bg-purple-600 hover:bg-purple-700
              text-white font-medium transition"
            >
              View Live Project
            </Link>

        </div>

        {/* Right Side Quick Info */}
        <div className="p-8 rounded-2xl bg-[#090314]/70 border border-purple-500/20 shadow-lg shadow-purple-900/20">

          <h3 className="text-2xl font-semibold text-white mb-6">
            Quick Info
          </h3>

          <ul className="space-y-4 text-gray-300">

            <li className="flex justify-between border-b border-purple-500/10 pb-2">
              <span className="text-gray-400">Name</span>
              <span>Avinash Kumar Bind</span>
            </li>

            <li className="flex justify-between border-b border-purple-500/10 pb-2">
              <span className="text-gray-400">Role</span>
              <span>Frontend Developer</span>
            </li>

            <li className="flex justify-between border-b border-purple-500/10 pb-2">
              <span className="text-gray-400">Stack</span>
              <span>React + TypeScript</span>
            </li>

            <li className="flex justify-between border-b border-purple-500/10 pb-2">
              <span className="text-gray-400">Tools</span>
              <span>Redux Toolkit, TanStack Query</span>
            </li>

            <li className="flex justify-between border-b border-purple-500/10 pb-2">
              <span className="text-gray-400">Learning</span>
              <span>Self-Taught</span>
            </li>
            <li className="flex justify-between border-b border-purple-500/10 pb-2">
              <span className="text-gray-400">Email</span>
              <span>avinash.kumar.bind08@gmail.com</span>
            </li>

          </ul>

        </div>

      </div>

    </section>
  );
};

export default About;