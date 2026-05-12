import { useState } from "react";
import {
  Home,
  User,
  Code,
  Briefcase,
  Mail,
  Menu,
  X,
} from "lucide-react";

const SideBar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", icon: <Home size={20} />, href: "#hero" },
    { name: "About", icon: <User size={20} />, href: "#about" },
    { name: "Skills", icon: <Code size={20} />, href: "#skills" },
    { name: "Projects", icon: <Briefcase size={20} />, href: "#projects" },
    { name: "Contact", icon: <Mail size={20} />, href: "#contact" },
  ];

  return (
    <>
      {/* MOBILE MENU BUTTON (Only visible on small screens) */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-5 left-5 z-50 md:hidden bg-[#14052e] p-2 rounded-lg border border-purple-500/30 text-white"
      >
        <Menu size={22} />
      </button>

      {/* OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed top-0 left-0 h-full z-50 transform transition-all duration-300 ease-in-out
        bg-linear-to-b from-[#14052e]/95 to-[#0b0118]/95 backdrop-blur-xl border-r border-purple-500/20 text-white
        
        ${open ? "translate-x-0 w-64" : "-translate-x-full w-64"} 
        md:translate-x-0 md:w-20 

        lg:w-32`}
      >
        {/* CLOSE BUTTON (MOBILE ONLY) */}
        <div className="flex justify-end p-4 md:hidden">
          <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-white">
            <X size={22} />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="mt-16 md:mt-10">
          <ul className="flex flex-col gap-6 px-4">
            {links.map((link) => (
              <li
                key={link.name}
                className="group relative flex items-center transition duration-300"
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-purple-500/10 hover:text-purple-400 w-full"
                >
                  {/* Icon remains centered in narrow mode */}
                  <span className="flex-shrink-0 mx-auto lg:mx-0">
                    {link.icon}
                  </span>

                  {/* Text: Hidden on Tablet (md), visible on Mobile (open) and Desktop (lg) */}
                  <span className={`transition-opacity duration-300 
                    ${open ? "inline" : "hidden"} 
                    lg:inline`}
                  >
                    {link.name}
                  </span>
                </a>

                {/* TOOLTIP: Only shows on Tablet/MD when text is hidden */}
                <span className="absolute left-20 bg-purple-600 text-white text-xs px-2 py-1 rounded opacity-0 pointer-events-none group-hover:md:opacity-100 group-hover:lg:opacity-0 transition-opacity hidden md:block">
                   {link.name}
                </span>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default SideBar;