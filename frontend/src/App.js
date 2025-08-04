import { Routes, Route } from "react-router-dom";
import Home from './pages/home'
import Login from './pages/login'
import Emailverify from "./pages/emailverify"
import Resetpassword from "./pages/resetpassword"
import { ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import bg from './assets/bg_img.png';
import Roadmap from "./pages/Roadmap";

function App() {
  return (
    <div 
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
   <ToastContainer/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/email-verify" element={<Emailverify/>}/>
        <Route path="/reset-password" element={<Resetpassword/>}/>
        {/* Fixed route to match the navigation in Header */}
        <Route path="/roadmap" element={<Roadmap/>}/>
      </Routes>
     
    </div>
  );
}

export default App;