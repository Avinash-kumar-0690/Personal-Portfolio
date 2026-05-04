import { projects } from '../../data/Projects';
import ProjectCard from './ProjectCard';

const FeaturedProjects = () => {
  return (
     <section className="project-section p-5 rounded-3xl bg-[#140b33] mb-5">
      <div className='my-3 mx-1 text-3xl font-semibold flex items-center gap-0.5 '>

      <h2>Featured Projects</h2>
      </div>
      <hr className="w-full h-px bg-purple-500/30 border-none my-6" />
      <div className='grid grid-cols-3 gap-6 '>

      {projects.map((project:any)=> {
          return(<ProjectCard project={project} />); 
        })}
        </div>
    </section>
  )
}

export default FeaturedProjects
