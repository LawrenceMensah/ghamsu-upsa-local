import { motion } from "framer-motion";
import {
  MdLocationOn,
  MdPhone,
  MdEmail,
  MdSend
} from "react-icons/md";

import { FaWhatsapp, FaGithub, FaInstagram } from 'react-icons/fa';


function Contact() {
  return(
    <div id="contact" className="pt-8 scroll-mt-24">
      <div className="w-full flex justify-center-safe py-1.5">
        <motion.h1
          initial={{ opacity: 0, y: 100 }} // Initial state (hidden below)
          whileInView={{ opacity: 1, y: 0 }} // Animate to this state when in view
          viewport={{ once: true }} // Optional: only animate the first time it scrolls into view
          transition={{ duration: 0.5 }} // Optional: duration of the transition
         className="text-3xl text-[#026ee2] mb-4 text-center md:text-left font-bold uppercase">Contact Me</motion.h1>
      </div>
      <div className="
        flex
        flex-wrap
        gap-6
        justify-center-safe
        items-start-safe
        h-auto
        py-15
        pt-8
        px-6
        ">
      <motion.div
        initial={{ opacity: 0, y: 100 }} // Initial state (hidden below)
        whileInView={{ opacity: 1, y: 0 }} // Animate to this state when in view
        viewport={{ once: true }} // Optional: only animate the first time it scrolls into view
        transition={{ duration: 0.5 }} // Optional: duration of the transition
       className="w-140 text-[#414141] shadow-2xl shadow-[#3333333d] p-7 rounded-2xl bg-[#fff] transition delay-150 duration-300 hover:-translate-y-1 hover:border-[#026ee2] hover:border-1">
        <h2 className="text-3xl text-center text-[#026ee2] mt-3 mb-1 font-semibold uppercase">Get In Touch</h2>
        <p className="w-full text-center">We would love to hear from you.</p>
        <div>
          <div className="flex items-center gap-3  py-4">
            <MdLocationOn size={28}  className="text-[#026ee2] mr-2"/>
            <div>
              <h3 className="text-2xl font-semibold">Location</h3>
              <span>Accra, Ghana</span>
            </div>
          </div>

          <div className="flex items-center gap-3 py-4">
            <MdPhone size={28} className="text-[#026ee2] mr-2"/>
            <div>
              <h3 className="text-2xl font-semibold">Phone</h3>
              <span>+233 53 882 1645</span>
            </div>
          </div>

          <div className="flex items-center gap-3 py-4">
            <MdEmail size={28} className="text-[#026ee2] mr-2"/>
            <div>
              <h3 className="text-2xl font-semibold">Email</h3>
              <span>Not available yet</span>
            </div>
          </div>

          <div className="flex items-center gap-3 py-4">
            <FaWhatsapp className="text-[#026ee2] text-3xl mr-2"/>
            <div>
              <h3 className="text-2xl font-semibold">WhatsApp</h3>
              <span>GHAMSU USPA LOCAL</span>
            </div>
          </div>
        </div>

      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 100 }} // Initial state (hidden below)
        whileInView={{ opacity: 1, y: 0 }} // Animate to this state when in view
        viewport={{ once: true }} // Optional: only animate the first time it scrolls into view
        transition={{ duration: 0.5 }} // Optional: duration of the transition
       className="w-140 text-[#414141] shadow-2xl shadow-[#3333333d] p-7 rounded-2xl bg-[#fff] transition delay-150 duration-300 hover:-translate-y-1 hover:border-[#026ee2] hover:border-1">
        <h2 className="text-3xl text-[#026ee2] mt-3 mb-1 font-semibold uppercase">Send a Message</h2>
          <form action="">
            <label htmlFor="">Your Name</label><br />
            <input type="text" placeholder="Enter your name here" className="w-full border-1 border-[#41414173] px-2 py-2 rounded-lg mb-7"/>

            <label htmlFor="">Email</label><br />
            <input type="text" placeholder="Enter your email here" className="w-full border-1 border-[#41414173] px-2 py-2 rounded-lg mb-7"/>

            <label htmlFor="">Message</label><br />
            <textarea name="" id="" placeholder="Enter your message" className="w-full border-1 border-[#41414173] px-2 py-2 rounded-lg mb-7 h-35"></textarea>

            <button className="bg-[#026ee2] text-[#fff] py-3 px-5 rounded-4xl flex  justify-center-safe items-center-safe gap-2 uppercase hover:bg-[#026ee2] hover:shadow-xl transition delay-150 duration-300 hover:translate-x-1">
              Send Message<MdSend/>
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

export default Contact