import { useNavigate } from "react-router-dom";
import "./App.css";
function App(){
  const navigate = useNavigate();
  return(
    <div className="container">
        <h1 className = "title">Welcome to Pop <span>X</span></h1>
        <p className="subtitle">Lorem ipsum dolor sit amet,consectetur adipiscing elit,sed do eiusmod tempor incididunt.</p>
    <button className="btn btn-primary" onClick={()=>navigate("/create")}>Create Account</button>
    <button className="btn btn-secondary" onClick={()=>navigate("/login")}>Already Registered? Login</button>
    </div>
  )

}
export default App