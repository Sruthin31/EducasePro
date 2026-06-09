import { useNavigate } from "react-router-dom";
import "./LoginPage.css";
function LoginPage(){
    const navigate = useNavigate();
    return(
        <div className="container">
            <h1 className="title">Signin to your Pop<span>X</span>account</h1>
            <p className="subtitle">Lorem ipsum dolor sit amet,consectetur adipiscing elit</p>
            
            <div className="form-group">
                <label className="label">Email Address</label>
                <input type="email" className="input" placeholder="Enter email address"/>
            </div>

            <div className="form-group">
                <label className="label">Password</label>
                <input type="password" className="input" placeholder="Enter password"/>
            </div>

            <button className="btn btn-primary">Login</button>
            <button className="btn btn-ghost" onClick={()=>navigate(-1)}>Back</button>      
              </div>
    )
}

export default LoginPage