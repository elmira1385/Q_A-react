import { useState } from 'react'



function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-col justify-center items-center h-full">
      <div>
        <p className="text-[#c59d5f] text-[40px] colorp">General Questions</p>
      </div>
      <div className="flex flex-col justify-between items-center gap-4">
        <div className="flex justify-between bg-white p-4 items-center shadow-md shadow-[#c59d5f] w-[620px]">
          <p className="tracking-[0.25rem]">
            do you accept all major credit cards?
          </p>
          <p className="flex justify-center items-center text-2xl bg-white px-1 border-2 text-[#c59d5f] border-[#c59d5f] ">
            +
          </p>
        </div>
      </div>
    </div>
  );
}

export default App
