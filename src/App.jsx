import { useState, lazy, Suspense } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
const Home = lazy(()=> import("./pages/Home"));
const About = lazy(()=> import("./pages/About"));
const Contact = lazy(()=> import("./pages/Contact"));
const Dashboard = lazy(()=> import("./pages/Dashboard"));
function App() {
  const [page, setPage] = useState("home")
  const renderPage = () => {
    switch(page) {
      case "home":
        return <Home/>
      case "about":
        return <About/>
      case "contact":
        return <Contact/>
      case "dashboard":
        return <Dashboard/>
      default:
        return <Home/>
    }
  }
  return (
   <div className="app">
    <h1>Company Portal</h1>
    <div className="nav-buttons">
      <button onClick={()=>setPage("home")}>Home</button>
      <button onClick={()=>setPage("about")}>About</button>
      <button onClick={()=>setPage("contact")}>Contact</button>
      <button onClick={()=>setPage("dashboard")}>Dashborad</button>
    </div>
    <div className="content">
      <Suspense fallback={<h3>Loading...</h3>}>
        {renderPage()}
      </Suspense>
    </div>
   </div>
  )
}

export default App
