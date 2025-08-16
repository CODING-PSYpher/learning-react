import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';

function App() {
  return (
    <>
    <BrowserRouter>
    <Link to="/">Allen</Link>| 
    <Link to="/classroom11">class11</Link>| 
    <Link to="/classroom12">class12</Link>

    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/classroom11" element={<ClassRoom11 />} />
      <Route path='/classroom12' element={<ClassRoom12 />} />
    </Routes>
    </BrowserRouter>
     
    </>
  )
}

function Landing(){
  return <div>
    welcome to allen
  </div>
}

function ClassRoom11(){
  return <div>
    hello there 11
  </div>
}

function ClassRoom12(){
  return <div>
    hello there 12
  </div>
}

export default App
