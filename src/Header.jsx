import { useState } from "react"
import { Menu, X } from "lucide-react";


function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="backdrop-blur-3xl fixed top-0 left-0 right-0 shadow-2xs bg-[#fff] shadow-[#d5d5d5] z-20">
     
      <nav className="w-full flex justify-between items-center-safe py-4.5 px-5 md:px-10">
        <div className="text-[#026ee2] text-lg font-bold md:ml-10">
          GHAMSU-UPSA LOCAL
        </div>

        <div className="hidden md:block text-[#5b5b5b] mr-10">
          <ul className="flex items-center-safe gap-10">
            <li><a href="#" className="hover:text-[#026ee2] transition delay-150 active:text-[#026ee2] focus:text-[#026ee2]">Home</a></li>
            <li><a href="#" className="hover:text-[#026ee2] transition delay-150 active:text-[#026ee2] focus:text-[#026ee2]">About</a></li>
            <li><a href="#" className="hover:text-[#026ee2] transition delay-150 active:text-[#026ee2] focus:text-[#026ee2]">Activities</a></li>
            <li><a href="#" className="bg-[#026ee2] py-3 px-5 rounded-3xl text-[#fff]">Contact</a></li>
          </ul>
        </div>

        <div className="md:hidden transition delay-150 text-[#5b5b5b] mr-1" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </nav>


        {isOpen && (
          <div className="md:hidden bg-[#fafdff] backdrop-blur-[150px] border-t-1 border-[#dddddd] h-65 transition delay-150 scroll-mt-24">
            <ul className="flex flex-col items-center-safe gap-10 h-auto pt-4">
              <li><a href="#" className="">Home</a></li>
              <li><a href="#" className="">About</a></li>
              <li><a href="#" className="">Activities</a></li>
              <li><a href="#" className="bg-[#026ee2] py-3 px-5 rounded-3xl text-[#fff]">Contact</a></li>
            </ul>
          </div>
        )}

    </div>
  )
}

export default Header