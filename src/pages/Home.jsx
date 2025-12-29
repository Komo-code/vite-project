import { useState } from "react";

function Home(){

  const[name, useName] = useState("");


  return(
    <div className="grid grid-cols-2 gap-6 bg-green-500 min-h-screen p-4">
      <div className=" flex flex-col bg-yellow-200 items-center justify-center">
        <h2 className="font-bold text-lg mb-7">Empowering the youths</h2>
        <p className="text-md text-italic">Offering financial assintance to our youth who are running businesses</p>
        <button className="mt-4 border rounded text-white px-2 py-1 bg-blue-600 hover:bg-blue-700 pointer-cursor">Karibu Nyumbani</button>
      </div>
      <div className=" flex items-center justify-center bg-orange-200">
        <p>image side</p>
      </div>
    </div>
    

  );
}

export default Home;