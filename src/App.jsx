
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import About from './components/About'
import Contact from './components/Contact'
import Home from './components/Home'

function App() {


  return (
    <>
    <h2>
      Hello this is main page (:
    </h2>

   <BrowserRouter>
             
          <nav style={{display:'flex', gap:'20px'}}>
            <Link to={'dhur'}>Home</Link>
            <Link to={'/mal'}>About</Link>
            <Link to={'/joy'}>Contact</Link>
          </nav>

          <Routes>
            <Route path='dhur' element={<Home></Home>}></Route>
            <Route path='/mal' element={<About></About>}></Route>
            <Route path='/joy' element={<Contact></Contact>}></Route>
          </Routes>

   </BrowserRouter>
    </>
  )
}

export default App
