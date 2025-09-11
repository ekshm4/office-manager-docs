import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Github } from "lucide-react";



const recentItems = [
  { name: "Project OverView", href: "/" },
  { name: "Societal Impact", href: "/social" },
  { name: "Minimum viable product", href: "/mvp" },
  { name: "Server Architecture", href: "/server-arch" },
  { name: "Get started", href: "/getStarted" },
  { name: "Developement tips", href: "/devtips"},
  { name: "Trouble shooting", href: "/troubleshooting"},
  { name: "Api reference", href: "/apireference"},
  { name: "Database schema", href: "/databaseschema"},
  { name: "Developement notes", href: "/developmentnotes"},
  { name: "Sequence diagram", href: "/sequencediagram"}

];

export default function Sidebar() {
  const location = useLocation();


  return (
    <div className=" bg-white text-black flex flex-col transition-all duration-300">
      {/* Main navigation */}
      <nav className="flex-1 p-2">

        {/* Recent section - hidden when minimized */}
             <div className="mt-8">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Docs
            </h3>
            <ul className=" w-[200px] text-white">
              {recentItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="block px-3 py-2 text-sm hover:bg-gray-800 hover:text-white rounded-lg transition-colors truncate"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
      </nav>

      {/* Bottom settings */}
      <div className="p-2 ">
        <Link
          to="https://github.com/ekshm4/office_manager"
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors`}
          title="github" 
        >
          <Github className="w-5 h-5" />
              <span className="transition-opacity duration-300">
              github
            </span>
         </Link>
      </div>
    </div>
  );
}


