import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './CreatePage.css';
function CreatePage(){
    const navigate = useNavigate();
    const[agency,setAgency] = useState("yes");

    return(
        <div className="container">
            <h1 className="title">Create your Pop <span>X</span> account</h1>

            <div className="form-group">
                <label className="label">Full Name <span className="req">*</span></label>
                <input type="text" className="input" placeholder="Enter full name"/>
            </div>

            <div className="form-group">
                <label className="label">Phone Number <span className="req">*</span></label>
                <input type="tel" className="input" placeholder="Enter phone number"/>
            </div>
            <div className="form-group">
                <label className="label">Email Address <span className="req">*</span></label>
                <input type="email" className="input" placeholder="Enter email address"/>
            </div>
            <div className="form-group">
                <label className="label">Password <span className="req">*</span></label>
                <input type="password" className="input" placeholder="Enter password"/>
            </div>
            <div className="form-group">
                <label className="label">Company Name </label>
                <input type="text" className="input" placeholder="Enter company name"/>
            </div>
            <div className="form-group">
                <label className="label">Are you an Agency? <span className="req">*</span></label>
               <div className="radio-group">
                <label className="radio-label">
                    <input type="radio" name="agency" value="yes" checked={agency ==="yes"} onChange={()=>setAgency("yes")}/> Yes
                </label>
                <label className="radio-label">
                    <input type="radio" name="agency" value="no" checked={agency ==="no"} onChange={()=>setAgency("no")}/> No
                </label>
               </div>
            </div>

            <button className="btn btn-primary" onClick={()=>navigate("/account")}> Create Account </button>
            <button className="btn btn-ghost" onClick={()=>navigate(-1)}>Back</button>
        </div>
    )
}
export default CreatePage