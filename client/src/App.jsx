import {BrowserRouter,Routes,Route} from "react-router-dom"
import Home from "./pages/Home/Home"
import Dashboard from "./pages/Dashboard/Dashboard" /*change*/
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import About from "./pages/About/About"
import Contact from "./pages/Contact/Contact"
import Terms from "./pages/Terms/Terms"
import Privacy from "./pages/Privacy/Privacy"
import Register from "./pages/Register/Register"
function App() {
  

  return (
    <>
    <Navbar/>
     <BrowserRouter>
        <Routes>
          <Route exact path = "/" element = {<Home/>}/>
          <Route exact path = "/terms" element = {<Terms/>}/>
          <Route exact path = "/about" element = {<About/>}/>
          <Route exact path = "/contact" element = {<Contact/>}/>
          <Route exact path = "/privacy" element = {<Privacy/>}/>
          <Route exact path="/register" element={<Register />} />
          <Route exact path = "/dashboard" element = {<Dashboard/>}/>
        </Routes>
      </BrowserRouter>
      <Footer/>
    </>
  )
}

export default App
