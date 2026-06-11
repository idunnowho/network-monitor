import { useEffect, useState } from "react"
import { getHello } from "./services/api"



function App() {
  // This is typescript section
  const [message, setMessage] = useState("");

  useEffect(() => {
    getHello().then((data) => {
      setMessage(data.Hello);
    });
  }, []);

  return (
    <>
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-bold">
          Network Monitor 
        </h1>
        <p className="mt-4">
          Backend Says: {message}
        </p>  
      </div>
      
    </>
  )
}

export default App
