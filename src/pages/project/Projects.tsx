import { useState } from "react";
import { projects } from "../../data/Projects";

interface ProjectProps {
  id: number;
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  image: string;
}

// Separate component for the expandable description to manage its own state
const ExpandableDescription = ({ text }: { text: string }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  // You can adjust the character limit or use line-clamp
  const shouldTruncate = text.length > 150;
  const displayText = isExpanded ? text : `${text.substring(0, 150)}...`;

  return (
    <div className="space-y-2">
      <p className="text-gray-300 leading-relaxed transition-all duration-300">
        <span className="md:hidden">{shouldTruncate ? displayText : text}</span>
        <span className="hidden md:inline">{text}</span>
      </p>
      
      {shouldTruncate && (
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-purple-400 text-sm font-medium md:hidden hover:text-purple-300"
        >
          {isExpanded ? "Show Less" : "Read More"}
        </button>
      )}
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="projects w-full sm:w-11/12">/
      {/* Responsive Title: Removed fixed ml-42 */}
      <h3 className="text-3xl  font-semibold text-white mb-6 text-center md:text-left">
        Featured Project
      </h3>

      <div className="mt-1 flex flex-col items-center">
        {projects.map((project: ProjectProps) => {
          const { id, title, description, github, live, image, tech } = project;
          return (
            <div
              key={id}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center
              bg-[#090314]/70
              border border-purple-500/20
              rounded-2xl
              p-6 md:p-8 mb-6 
              shadow-lg shadow-purple-900/20 w-full"
            >
              {/* Project Image */}
              <div className="w-full">
                <img
                  src={image}
                  alt={title}
                  className="rounded-xl shadow-lg w-full object-cover"
                />
              </div>

              {/* Project Details */}
              <div className="space-y-4">
                <h4 className="text-2xl font-semibold text-white">{title}</h4>

                {/* RESPONSIVE DESCRIPTION WITH READ MORE */}
                <ExpandableDescription text={description} />

                <p className="text-gray-400 text-sm italic">
                  Built with: {tech.join(", ")}
                </p>

                {/* RESPONSIVE BUTTONS */}
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <a
                    href={live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center px-6 py-3 rounded-lg
                    bg-purple-600 hover:bg-purple-700
                    text-white font-medium transition"
                  >
                    Live Project
                  </a>
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center px-6 py-3 rounded-lg
                    border border-purple-500/50 hover:bg-purple-500/10
                    text-white font-medium transition"
                  >
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;