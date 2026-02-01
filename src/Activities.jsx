import React from 'react'
import { motion } from "framer-motion";
import emptyImage from "./assets/download.jpeg"


function Activities() {
  return (
   <div className="py-15 md:py-20 px-6 md:px-10 w-full flex flex-col scroll-mt-24">
      <motion.h1
        initial={{ opacity: 0, y: 100 }} // Initial state (hidden below)
        whileInView={{ opacity: 1, y: 0 }} // Animate to this state when in view
        viewport={{ once: true }} // Optional: only animate the first time it scrolls into view
        transition={{ duration: 0.5 }} // Optional: duration of the transition
       className='text-4xl md:text-4xl font-bold p-2 text-[#026ee2] text-center pb-10'>Our Weekly Activities</motion.h1>

      <div className='flex justify-center-safe items-center-safe flex-wrap gap-15 ml-10 mr-10'>
        <motion.div 
        initial={{ opacity: 0, y: 100 }} // Initial state (hidden below)
        whileInView={{ opacity: 1, y: 0 }} // Animate to this state when in view
        viewport={{ once: true }} // Optional: only animate the first time it scrolls into view
        transition={{ duration: 0.5 }} // Optional: duration of the transition
        className="w-full md:w-90 max-h-auto pb-5 shadow-xl rounded-[5px]">

          <div className="w-full">
            <img src={emptyImage} alt="" className="max-h-40 w-full rounded-[5px]"/>
          </div>

          <div className="w-full">
            <p className='text-base/7 text-[#666666] text-[13px] md:text-[15px] font-normal mt-2 px-2'>Monday Prayer Meeting</p>
            <h3 className='text-2xl md:text-3xl font-bold px-2 text-[#373737]'>Theopany Hour</h3>

          </div>
        </motion.div>

        <motion.div 
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="w-full md:w-90 max-h-auto pb-5 shadow-xl rounded-[5px]">

          <div className="w-full relative">
            <img src={emptyImage} alt="" className="max-h-40 w-full rounded-[5px]"/>
          </div>

          <div className="w-full">
            <p className='text-base/7 text-[#666666] text-[13px] md:text-[15px] font-normal mt-2 px-2'>Tuesday Bible Study</p>
            <h3 className='text-2xl md:text-3xl font-bold px-2 text-[#373737]'>Bible Study</h3>
          </div>
        </motion.div>

        <motion.div 
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="w-full md:w-90 max-h-auto pb-5 shadow-xl rounded-[5px]">

          <div className="w-full relative">
            <img src={emptyImage} alt="" className="max-h-40 w-full rounded-[5px]"/>
          </div>

          <div className="w-full">
            <p className='text-base/7 text-[#666666] text-[13px] md:text-[15px] font-normal mt-2 px-2'>Sunday Service</p>
            <h3 className='text-2xl md:text-3xl font-bold px-2 text-[#373737]'>Church Service</h3>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Activities