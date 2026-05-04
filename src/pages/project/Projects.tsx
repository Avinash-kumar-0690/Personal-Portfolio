import { projects } from "../../data/Projects";



interface ProjectProps {
  id: number
  title: string
  description: string
  tech: string[]
  github: string
  live: string
  image: string
}


const Projects = () => {
  return (
    <section id="projects" className="projects w-11/12">
        
      {/* Featured Project */}
        <h3 className="text-3xl ml-42 font-semibold text-white mb-6">
          Featured Project
        </h3>
      <div className="mt-1 flex flex-col items-center ">
   
{projects.map((project:ProjectProps) => {
  const {id, title, description,  github, live, image} = project; 
  return (

    <div
    className="grid md:grid-cols-2 gap-8 items-center
    bg-[#090314]/70
    border border-purple-500/20
    rounded-2xl
    p-8 mb-3 
          shadow-lg shadow-purple-900/20"
          key={id}
        >

          {/* Project Image */}
          <img
            src={image}
            alt="Cartify Project"
            className="rounded-xl shadow-lg"
          />

          {/* Project Details */}
          <div className="space-y-4">

            <h4 className="text-2xl font-semibold text-white">
              {title}
            </h4>

            <p className="text-gray-300 leading-relaxed">
              {description}
            </p>

            <p className="text-gray-300 leading-relaxed">
              It demonstrates practical usage of Redux Toolkit for
              state management, TanStack Query for server data
              handling, and Tailwind CSS for responsive UI design.
            </p>
            <div className="flex justify-around">
            <a
              href={live}
              target="_blank"
              className="inline-block mt-4 px-6 py-3 rounded-lg
              bg-purple-600 hover:bg-purple-700
              text-white font-medium transition"
            >
              View Live Project
            </a>
            <a
              href={github}
              target="_blank"
              className="inline-block mt-4 px-6 py-3 rounded-lg
              bg-purple-600 hover:bg-purple-700
              text-white font-medium transition"
            >
              View Source Code
            </a>
              </div>

          </div>

        </div>
        )
        })}

      </div>
        

    </section>
  )
}

export default Projects
