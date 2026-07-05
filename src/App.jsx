import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className='container'>
      <div className='form-container'>
        <div className='form-toggle'>
          
          <button
            className={isLogin ? 'active' : ''}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={!isLogin ? 'active' : ''}
            onClick={() => setIsLogin(false)}
          >
            Signup
          </button>
        </div>

        {isLogin ? (
          <div className='form'>
            <h2>Login form</h2>
            <input type='email' placeholder='email' />
            <input type='password' placeholder='password' />
            <a href='#'>forgot password</a>
            <button>login</button>
            <p>
              not a member{' '}
              <a href='#' onClick={() => setIsLogin(false)}>
                Signup
              </a>
            </p>
          </div>
        ) : (
          <div className='form'>
            <h2>Signup form</h2>
            <input type='text' placeholder='name' />
            <input type='email' placeholder='email' />
            <input type='password' placeholder='password' />
            <button>signup</button>
            <p>
              already a member{' '}
              <a href='#' onClick={() => setIsLogin(true)}>
                Login
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
export default App;
