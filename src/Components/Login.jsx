import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';

const Login = () => {
  
  let {newUser} = useParams()
  console.log(newUser);

  let navigate = useNavigate();

  let handleNavigate = () =>{
    navigate("/")
  }

  return (
    <div>
      Login - {newUser}
      <button onClick={handleNavigate}>Click Me</button>
    </div>
  )
}

export default Login
