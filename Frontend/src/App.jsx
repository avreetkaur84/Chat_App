import { useEffect } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { Toaster } from 'sonner';
import axios from 'axios';
import Signup from './pages/Auth/SignupPage';
import Login from './pages/Auth/LoginPage';
import ChatApp from './components/Chat/ChatApp';

// const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
// const API = `${BACKEND_URL}/api`;


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        {/* <Toaster position="top-right" richColors /> */}
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ChatApp />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;