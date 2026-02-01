import { motion } from "framer-motion";
import emptyImage from "./assets/download.jpeg"
import { ArrowRight } from "lucide-react";


function About(){
  return(
    <div className="flex flex-col md:flex-row items-center-safe gap-10 h-auto py-15 md:py-20 px-6 md:px-10 scroll-mt-24">

      <motion.div
      initial={{ opacity: 0, y: 100 }} // Initial state (hidden below)
      whileInView={{ opacity: 1, y: 0 }} // Animate to this state when in view
      viewport={{ once: true }} // Optional: only animate the first time it scrolls into view
      transition={{ duration: 0.5 }} // Optional: duration of the transition
      className=" flex-1/2 w-full md:ml-10 relative h-120 md:h-70">
        <img src={emptyImage} alt="" className="max-h-50 w-50 md:w-80 rounded-2xl md:absolute md:top-0 md:left-25 shadow-2xl z-0 hover:border-[#026ee2] "/>
        <img src={emptyImage} alt="" className="max-h-50 w-50 md:w-80 rounded-2xl absolute top-10 left-30 md:absolute md:top-20 md:left-60 shadow-2xl"/>
      </motion.div>

      <motion.div 
      initial={{ opacity: 0, y: 100 }} // Initial state (hidden below)
      whileInView={{ opacity: 1, y: 0 }} // Animate to this state when in view
      viewport={{ once: true }} // Optional: only animate the first time it scrolls into view
      transition={{ duration: 0.5 }} // Optional: duration of the transition
      className="flex-1/2 w-full md:mr-10 mt-10 md:mt-0">
        <h1 className="text-4xl md:text-4xl font-bold p-2 text-[#026ee2]">About</h1>
        <p className="max-w-[510px] text-base/7 text-[#373737] p-2 text-3xl mb-2 md:mb-6">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex dignissimos ipsum eligendi inventore aspernatur cum veritatis itaque ab illum magnam alias animi cupiditate perspiciatis fugit fuga quia, tempore consectetur ratione.</p>

        <button className="bg-[#026ee2] w-full md:w-40 md:w-1/2 py-2 rounded-[5px] text-white font-semibold flex items-center-safe justify-center-safe gap-3 transition-all delay-250 hover:transition-all hover:delay-250 hover:translate-x-1.5">
          See More
          <ArrowRight className="w-5 h-5 text-white" />
        </button>
      </motion.div>

    </div>
  )
}

export default About