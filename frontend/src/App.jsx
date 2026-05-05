import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar.jsx'
import LoginSignup from './components/LoginSignup.jsx'
import SignupCard from './components/RegisterPage.jsx'
import LoginCard from './components/LoginPage.jsx'

function App() {
  const [page, setPage] = useState("landing")

  return(
    <div>
      <Navbar />
      <div className ='container'>
      <div className='card-section'>
        {page === "landing" && (
          <LoginSignup 
          title="Welcome to Waldzy Company"
          description="We are Providing you a template for something big and
          espeacilly for AI company who wants to grow their company"
          onLoginClick={() => setPage("login")}
          onSignupClick={() => setPage("register")}
          />
        )}

        {page === "login" && (
          <LoginCard
          title="Login Page"
          description1="Input Username"
          description2="Input Password Here"
          button_desc1="Log in"
          button_desc2="Back"
          onBack={() => setPage("landing")}
          />
        )}
        {page === "register" && (
          <SignupCard 
          title="SignUp"
          description1="Input Username"
          description2="input Password"
          button_desc1="Sign Up"
          button_desc2="Back"
          onBack = {() => setPage("landing")}
          />
        )}
      </div>
      </div>
    </div>
  )
}

export default App;
