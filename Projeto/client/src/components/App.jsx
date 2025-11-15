import React from 'react';
import Nav from './Utils/Nav.jsx';
import Admin from './Admin/Admin.jsx';
import ContactUsAdmin from './Admin/ContactUsAdmin.jsx';
import InserirDestinos from './Admin/InserirDestinos.jsx';
import GerirUtilizadores from './Admin/GerirUtilizadores.jsx';
import Register from './Perfil/Register.jsx';
import Login from './Perfil/LogIn.jsx';
import Home from './Home.jsx';
import { getCookie } from './Utils/getCookie.jsx';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import '../index.css'

export default class App extends React.Component {
  render() {
    return (
      <div className="min-h-screen bg-dark text-primary">
        <Nav />
        <div className="p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="LogIn" element={<Login />} />
            <Route path="Register" element={<Register />} />

            <Route element={<ProtectedRoute />}>
              <Route path="Admin" element={<Admin />} />
              <Route path="Admin/ContactUsAdmin" element={<ContactUsAdmin />} />
              <Route path="Admin/InserirDestinos" element={<InserirDestinos />} />
              <Route path="Admin/GerirUtilizadores" element={<GerirUtilizadores />} />
            </Route>
          </Routes>
        </div>
      </div>
    );
  }
}

const ProtectedRoute = ({ redirectPath = '/LogIn' }) => {
  const auth = getCookie('Auth');
  if (auth !== 'true') {
    return <Navigate to={redirectPath} replace />;
  }
  return <Outlet />;
};
