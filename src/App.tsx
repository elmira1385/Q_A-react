import { useState } from 'react'
import Section from './Components/Section';



function App() {
  const [open,setopen]=useState<number|null>(null)
  const toggle=(Number:number)=>{
   if(open===Number){
    setopen(null)
   }else{
    setopen(Number)
   }
  }
  return (
    <div className="flex flex-col justify-center items-center h-full gap-10">
      <div>
        <p className="text-[#c59d5f] text-[40px] colorp">General Questions</p>
      </div>
      <div className="flex flex-col gap-3 ">
        <Section doWork={()=>toggle(1)} situation={open===1} title="Do you accept all major credit cards?"/>
        <Section doWork={()=>toggle(2)} situation={open===2} title="Do you suppport local farmers?"/>
        <Section doWork={()=>toggle(3)} situation={open===3} title="Ddo you use organic ingredients?"/>
      </div>
    </div>
  );
}

export default App
