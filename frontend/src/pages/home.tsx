import { useNavigate } from "react-router-dom"

export default function Home() {

    const navigate = useNavigate();


  return (  
    <>
        <div className="min-h-screen flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <h1 className="text-4xl font-bold text-white">Network Monitor</h1> 
                <button onClick={() => navigate("/login")} className="rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500 font-bold">
                    Login
                </button>
            </div>
      </div>
    </>
  )
}