

 const skills = [
  {
    category: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React"],
  },
  {
    category: "State Management",
    items: ["Redux Toolkit", "TanStack Query"],
  },
  {
    category: "Routing & Architecture",
    items: ["React Router", "Component Based Architecture"],
  },
  {
    category: "Styling",
    items: ["Tailwind CSS", "Responsive Design"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Vite", "REST API Integration"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className=" skills-section py-5 w-full sm:w-11/12 bg-[#220d3c] text-white rounded-2xl">
      <div className="nebula-top"></div>
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-5">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-purple-500/20 
              bg-linear-to-br from-[#14052e]/80 to-[#0b0118]
              backdrop-blur-lg hover:border-purple-500/40
              transition"
            >
              <h3 className="text-xl font-semibold mb-4 text-purple-400">
                {skill.category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {skill.items.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm rounded-full
                    bg-purple-500/10 border border-purple-400/20"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;

