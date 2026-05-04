import {Home, User, Code, Briefcase, Mail} from "lucide-react"


const SideBar = () => {


  return (
    <aside className="fixed pl-4 left-0 h-full w-32 z-10">
      <div className="h-full flex flex-col bg-linear--bfrom-[#14052e]/90-[#0b0118]/60 backdrop-blur-xl border-r border-purple-500/20">

        <nav>
          <ul className="flex gap-8 flex-col text-lg font-medium mt-35">
            <li className="hover:text-purple-400  transition duration-300 cursor-pointer">
              <a href="#hero" className="flex gap-2">
              <Home />
                Home
              </a>
            </li>
            <li className="hover:text-purple-400  transition duration-300 cursor-pointer">
              <a href="#about" className="flex gap-2">
              <User />
                About
              </a>
            </li>
            <li className="hover:text-purple-400  transition duration-300 cursor-pointer">
              <a href="/#skills" className="flex gap-2">
              <Code />
                Skills
              </a>
            </li>
            <li className="hover:text-purple-400  transition duration-300 cursor-pointer">
              <a href="/#projects" className="flex gap-2">
              <Briefcase />
                Projects
              </a>
            </li>
            <li className="hover:text-purple-400  transition duration-300 cursor-pointer">
              <a href="#contact" className="flex gap-2">
              <Mail />
                Contact
              </a>
            </li>

          </ul>
        </nav>

      </div>
    </aside>
  );
};

export default SideBar;