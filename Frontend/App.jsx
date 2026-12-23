import React from 'react'
import NavbarComp from './NavbarComp';
import { BrowserRouter , Routes , Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Registration from './Registration';
import Login from './Login';
import ViewEmployee from './ViewEmployee';
import AddEmployee from './AddEmployee';
import UpdateEmployee from './UpdateEmployee';
import ProtectedRoutes from './ProtectedRoutes';
import { AuthProvider } from './AuthProvider';

const App = () => {
  return (
    <AuthProvider>
    <BrowserRouter>
      <NavbarComp/>
    <ToastContainer/>
      <Routes>
        <Route path='/register' element={<Registration/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/' element={<ProtectedRoutes><ViewEmployee/></ProtectedRoutes>}/>
        <Route path='/addEmp' element={<ProtectedRoutes><AddEmployee/></ProtectedRoutes>}/>
        <Route path='/updateEmp/:eid' element={<ProtectedRoutes><UpdateEmployee/></ProtectedRoutes>}/>
      </Routes>
    </BrowserRouter>
    </AuthProvider>
  )
}

export default App