import Card from "../../components/ui/Card"

interface ProjectProps {
  id: number
  title: string
  description: string
  tech: string[]
  github: string
  live: string
  image: string
  summary:string;
}
const ProjectCard = ({project}:{ project:ProjectProps}) => {
    const {id, title, summary,   github, live, image} = project; 
  return (
      <>
<Card className={`${title}-project`} id={id} >
  <h3 className="text-xl font-semibold mb-2">{title}</h3>
  <img src={image} alt={`${title} screenshot`} className="w-full h-64 object-cover mb-4 rounded" />
  <p className="text-gray-300 mb-4">{summary}</p>
  <div className="flex gap-4 w-full">
    <button className="w-5/6 ">

    <a href={live} className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">
      View Project
    </a>
    </button>
    <button className="w-5/6">

    <a href={github} className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">
      Source Code
    </a>
    </button>
  </div>
</Card>

      </>
  )
}

export default ProjectCard
