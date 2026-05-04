import cartifyImg from "../assets/projects-img/E-commerce_website_on_purple_gradient_background.webp"
import DashboardImg from "../assets/projects-img/Admin-Dashboard.webp"
export type Project = {
  id: number
  title: string
  summary: string
  description: string
  tech: string[]
  github: string
  live: string
  image: string
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Cartify - E-commerce Web Application",
    summary:
      "Scalable e-commerce frontend with optimized state and server data flow.",
    description:
      "Engineered a production-style e-commerce frontend using React and TypeScript with a focus on scalability and predictable state management. Combined Redux Toolkit for global UI state and TanStack Query for server state to separate concerns and reduce unnecessary re-renders. Implemented optimized data fetching, caching, and background updates to improve perceived performance. Structured routing and component architecture to support future feature expansion while maintaining code clarity and maintainability.",
    tech: ["React", "TypeScript", "Redux Toolkit", "TanStack Query", "React Router", "Tailwind"],
    github: "https://github.com/Avinash-kumar-0690/e-commerce",
    live: "https://cartify-frontend-inky.vercel.app",
    image: cartifyImg,
  },

  {
    id: 2,
    title: "Admin Employee Dashboard",
    summary:
      "Role-based dashboard enabling efficient task and user management.",
    description:
      "Developed a role-based dashboard with clearly separated admin and employee workflows to manage tasks and user data efficiently. Designed CRUD operations with predictable state updates using Redux Toolkit, ensuring consistency across views. Implemented filtering and task status handling to simulate real-world management scenarios. Focused on UI clarity, reusable components, and scalable state structure to support additional roles or features without major refactoring.",
    tech: ["React", "TypeScript", "Redux Toolkit", "Tailwind"],
    github: "https://github.com/Avinash-kumar-0690/Admin-Employee-Dashboard",
    live: "https://admin-employee-dashboard-gold.vercel.app/",
    image: DashboardImg,
  },

  {
    id: 3,
    title: "Personal Portfolio",
    summary:
      "Performance-focused portfolio with reusable architecture and clean UX.",
    description:
      "Built a responsive developer portfolio emphasizing component reusability, clean layout structure, and smooth navigation. Designed modular UI sections to allow easy content updates and future scalability. Optimized asset usage and layout rendering for faster load times and better user experience. Structured the project to reflect real-world frontend practices, including separation of concerns and maintainable styling with Tailwind.",
    tech: ["React", "TypeScript", "Tailwind", "React Router"],
    github: "https://github.com/yourusername/portfolio",
    live: "https://yourportfolio.vercel.app",
    image: cartifyImg,
  },
]