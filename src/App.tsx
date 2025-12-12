import './App.css';
import {useNavigate} from "react-router-dom"

export function App() {

  const navigate = useNavigate()

  return (
    <>
      <div id="mb-body">
        <div id="mb-container">

          <div id="mb-header">
            <h1>Extude</h1>
          </div>

          <div id="mb-form">
            <input type="email" placeholder="Email" className='mb-form-input'/>
            <input type="password" placeholder="Password" className='mb-form-input'/>
            <p>Forgot password ?</p>
          </div>

          <div id="mb-footer">
            <button id='mb-footer-btn' onClick={(() => navigate('/home'))}>Login</button>
            <p>Create Account</p>
          </div>
        </div>

      </div>
    </>
  )
}