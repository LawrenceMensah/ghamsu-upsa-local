import { motion } from "framer-motion";
import { FaWhatsapp, FaGithub, FaInstagram } from 'react-icons/fa';
import {
  MdLocationOn,
  MdPhone,
  MdEmail
} from "react-icons/md";

function Footer() {
  return(
    <motion.div
      initial={{ opacity: 0, y: 100 }} // Initial state (hidden below)
      whileInView={{ opacity: 1, y: 0 }} // Animate to this state when in view
      viewport={{ once: true }} // Optional: only animate the first time it scrolls into view
      transition={{ duration: 0.5 }} // Optional: duration of the transition
     className="bg-[#dfeeff]">
      <div className="
        bg-[#dfeeff]
        flex
        flex-wrap
        gap-10
        justify-center-safe
        items-start-safe
        h-auto
        pt-15
        pb-15
        px-6
        text-[#fff]
        ">

        <div className='w-full md:w-auto'>
          <div className='h-25'>
            <h2 className='text-3xl font-bold mb-3 text-[#373737]'>GHAMSU UPSA LOCAL.</h2>
            <span className='mb-3 text-[#373737]'>The Spirit filled Church</span>
          </div>

          <div>
            
            <span className="flex gap-2 justify-start-safe items-center-safe">
            <a href="https://wa.me/0536901562" target="_blank" className="bg-[#25D366] border-2 border-white h-10 w-10 rounded-full flex justify-center-safe items-center-safe transition delay-150 duration-300 hover:-translate-y-0.5"><FaWhatsapp color="#dfeeff" className="text-1xl"/></a>

            <a href="https://github.com/LawrenceMensah" target="_blank" className="bg-[#333] border-2 border-white h-10 w-10 rounded-full flex justify-center-safe items-center-safe transition delay-150 duration-300 hover:-translate-y-0.5"><FaGithub color="#dfeeff" className="text-1xl"/></a>

            <a href="https://wa.me/0536901562" target="_blank" className="bg-[#C13584] border-2 border-white h-10 w-10 rounded-full flex justify-center-safe items-center-safe transition delay-150 duration-300 hover:-translate-y-0.5"> <FaInstagram color="#dfeeff" className="text-1xl"/></a>
            </span>
          </div>
        </div>

        <div className='w-full md:w-60'>
          <h3 className='text-lg font-bold text-[#373737]'>Quick Links</h3>
          <ul className='text-[#373737]'>
            <a href="#home"><ol className="py-2 transition delay-150 duration-300 hover:translate-x-1">Home</ol></a>
            <a href="#services"><ol className="py-2 transition delay-150 duration-300 hover:translate-x-1">About</ol></a>
            <a href="#about"><ol className="py-2 transition delay-150 duration-300 hover:translate-x-1">Activities</ol></a>
            <a href="#contact"><ol className="py-2 transition delay-150 duration-300 hover:translate-x-1">Contact</ol></a>
          </ul>
        </div>

        <div className='w-full md:w-60'>
          <h3 className='text-lg font-bold text-[#373737]'>Weekly Activities</h3>
          <ul className='text-[#373737]'>
            <ol className="py-2 transition delay-150 duration-300 hover:translate-x-1">Prayer Meeting</ol>
            <ol className="py-2 transition delay-150 duration-300 hover:translate-x-1">Bible Studies</ol>
            <ol className="py-2 transition delay-150 duration-300 hover:translate-x-1">Sunday Service</ol>
            
          </ul>
        </div>

        <div className='w-full md:w-86'>
          <h3 className='text-lg font-bold text-[#373737]'>Contact Info</h3>
          <ul>
            <ol className="py-2 transition delay-150 duration-300 hover:translate-x-1">
              <div className="flex items-center gap-0.5">
                          <MdLocationOn size={18}  className="text-[#373737] mr-1"/>
                          <div>
                            <span className='text-[#373737]'>Accra, Ghana</span>
                          </div>
                        </div>
            </ol>
            <ol className="py-2 transition delay-150 duration-300 hover:translate-x-1">
              <div className="flex items-center gap-0.5">
              <MdPhone size={18} className="text-[#373737] mr-1"/>
              <div>
                <span className='text-[#373737]'>+233 53 882 1645</span>
              </div>
            </div>
            </ol>
            <ol className="py-2 transition delay-150 duration-300 hover:translate-x-1">
              <div className="flex items-center gap-0.5">
              <MdEmail size={18} className="text-[#373737] mr-1"/>
              <div>
                <span className='text-[#373737]'>Not available yet</span>
              </div>
            </div>
            </ol>
          </ul>
        </div>

        

      </div>

      
      <div className='w-full flex flex-col justify-center-safe items-center-safe bg-[#dfeeff]'>
        <hr className='w-[70%] h-1 border-[#e8e8e832] border-t-1 mb-5'/>
        <span className='font-light text-[13px] md:text-[15px] mb-1 text-[#373737]'>© 2026 Ghamsu UPSA Local. All rights reserved.</span>
        <span className='font-light text-[13px] md:text-[15px] mb-10 text-[#373737]'>The Spirit filled church</span>
      </div>
    </motion.div>
  )
}

export default Footer


      