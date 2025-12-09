import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/AuthService';

function Login() 
{
  const [user,setUser] = useState({username:"",password:""});
  const [error,setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit=(e)=>{
      e.preventDefault();

      AuthService.login(user).then(res=>{
        if(res.data === true)
        {
            localStorage.setItem("logged","true");
            navigate("/");
        }
        else
        {
          setError("Invalid Username or Password");
        }
      })
  }

  return (
    <div className='container-fluid mt-5 pt-5'>
      <div className='row'>

        {/* ✅ COMPANY + QUOTE MOVED MORE TO RIGHT (SAFE WAY) */}
        <div className='col-md-5 offset-md-2 d-flex flex-column justify-content-center align-items-start'>
          <h1 style={{ fontSize: "48px", fontWeight: "bold" }}>BridgeSoft</h1>
          <p className='mt-4' style={{ fontSize: "18px", fontStyle: "italic" }}>
            "Bridging innovation with technology to build a smarter tomorrow."
          </p>
        </div>

        {/* ✅ LOGIN CARD (UNCHANGED & SAME ROW) */}
        <div className='col-md-5 d-flex justify-content-start'>
          <div 
            className='card p-5'
            style={{ backgroundColor: "#ecf0f1", marginTop:"100px",width:"70%"}}
          >

            <form>
              <input type="text" className='form-control my-2' autoComplete='off' placeholder='Username' style={{padding:"14px 16px"}}
              value={user.username}
              onChange={(e)=>{
                setUser({...user,username:e.target.value})
                setError("")
              }}/>

              <input type="password" className='form-control mt-2' placeholder='Password' style={{padding:"14px 16px"}}
              value={user.password}
              onChange={(e)=>{
                setUser({...user,password:e.target.value})
                setError("")
              }}/>

              {error  && <small className="text-danger">{error}</small>}

              <button className='btn btn-primary w-100 mt-4'
              onClick={handleSubmit} style={{font:"20px Helvetica,Arial,sans-serif",fontWeight:"bold"}}> 
                Log in 
              </button>
            </form>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Login
