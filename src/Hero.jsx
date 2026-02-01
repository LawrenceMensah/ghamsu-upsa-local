import emptyImage from "./assets/download.jpeg"

function Hero() {
  return(
    <div className="flex flex-col md:flex-row items-center-safe gap-10 bg-[#dfeeff] h-auto mt-16 py-15 md:py-25 px-6 md:px-10 z-10 scroll-mt-24">
      <div className="flex-1/2 w-full md:ml-10">
        <div className="mb-3 md:mb-4">
          <h1 className="text-4xl md:text-5xl font-bold p-2">Welcome to GHAMSU</h1>
          <span className="text-4xl md:text-5xl font-bold p-2 text-[#026ee2]">UPSA-LOCAL</span>
        </div>

        <p className="text-base/7 text-[#373737] p-2 text-3xl mb-2 md:mb-6">
          GHAMSU UPSA is a vibrant youth denomination on the UPSA campus embodying the Methodist tradition on Campus to ensure your growth in Christ.
        </p>

        <div className="flex flex-col md:flex-row gap-5">
          <button className="bg-[#026ee2] w-full md:w-40 md:w-1/2 py-2 rounded-[5px] text-white font-semibold">Contact Now</button>
          <button className="bg-[#ffffff] w-full md:w-40 md:w-1/2 py-2 rounded-[5px] text-black font-semibold">Learn More</button>
        </div>
      </div>

      <div className="flex-1/2 w-full md:mr-10">
        <img src={emptyImage} alt="" className="max-h-80 w-full rounded-2xl"/>
      </div>
    </div>
  )
}

export default Hero