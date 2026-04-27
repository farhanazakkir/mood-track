
// import { Route, Routes } from 'react-router-dom'

// import './App.css'
// import Landing from './pages/Landing'
// import Header from './components/Header'
// import Footer from './components/Footer'
// import Login from './pages/Login'
// import Register from './pages/Register'
// import Dashboard from './pages/Dashboard'
// import PageNotFound from './pages/PageNotFound'

// function App() {
 

//   return (
//     <>
//      <Header/>
// <Routes>
 
//  <Route path='/' element={<Landing/>} />
//  <Route path='/login' element={<Login/>} />
//  <Route path='/register' element={<Register/>} />
//  <Route path='/dashboard' element={<Dashboard/>} />
//  <Route path='*' element={<PageNotFound/>} />

// </Routes>
//      <Footer/> 
   
//     </>
//   )
// }

// export default App
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddMood from "./pages/AddMood";
import EditMood from "./pages/EditMood";
import Landing from "./pages/Landing";
import Header from "./components/Header";
import Footer from "./components/Footer";




function App() {
  return (
 <>
 <Header/>
 <Routes>
        
              <Route path="/" element={<Landing/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>

        <Route path="/dashboard" element={
    
      <Dashboard />
    
  }/>

        <Route path="/add" element={<AddMood/>}/>
        <Route path="/edit/:id" element={<EditMood/>}/>
      </Routes>
 <Footer/>
 </>
      
      
  );
}

export default App;


