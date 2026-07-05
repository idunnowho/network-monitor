import { Routes, Route} from "react-router-dom";
import Login from "./pages/login";
import Home from "./pages/home";

function App() {
  // This is typescript section
  // const [message, setMessage] = useState("");

  // useEffect(() => {
  //   getHello().then((data) => {
  //     setMessage(data.message);
  //   });
  // }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App
