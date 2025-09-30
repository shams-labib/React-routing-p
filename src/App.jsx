
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import About from './components/About'
import Contact from './components/Contact'
import Home from './components/Home'

function App() {


  return (
    <div className='container mx-auto  flex items-center justify-center mt-[100px]'>
    <div className='w-[500px] p-10 flex flex-col justify-start items-center border-1 shadow-lg border-gray-100 rounded-2xl bg-amber-50'>
      <h2 className='text-3xl mt-5'>
      Hello this is main page (:
    </h2>

   <BrowserRouter>
             
          <nav style={{display:'flex', gap:'20px', marginTop:'30px'}}>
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
    </div>
    </div>
  )
}

export default App
