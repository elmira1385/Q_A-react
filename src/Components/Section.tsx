import type React from "react"


interface SectionType{
title:string
doWork:()=>void
situation:boolean
}


const Section=({title,doWork,situation}:SectionType)=>{
    return(
    <>
    <div className="flex flex-col bg-white p-6 gap-4 shadow-lg shadow-gray-300 w-[620px] rounded-md justify-center ">
       <div className="flex justify-between items-center">
          <p className="tracking-[0.25rem]  text-[#102a42]">
            {title}
          </p>
          <p onClick={doWork} className="flex justify-center items-center text-2xl bg-white px-2 border-2 text-[#c59d5f] border-[#c59d5f] cursor-pointer hover:scale-90 hover:transition-all">
            {situation?"-":"+"}
          </p>
          </div>
          <div className="flex flex-col  gap-8 ">
            {situation  ? (<><hr className="text-gray-300 " />
            <p className="text-[#617d98]">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Est dolore illo dolores quia nemo doloribus quaerat, magni numquam repellat reprehenderit.</p></>):null}
        
          </div>
        </div>
        </>
        )
}

export default Section