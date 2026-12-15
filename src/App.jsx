import { Routes, Route, Navigate } from "react-router-dom";

import Signup from "./pages/signup"; 
import Login from "./pages/login";
import UserDetails from "./pages/userdetails";
import Welcome from "./pages/welcome";
import ThankYou from "./pages/thankyou";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      
      <Route path="/signup" element={<Signup />} />

      <Route path="/user-details" element={<UserDetails />} />

      <Route path="/welcome" element={<Welcome />} />

      <Route path="/thank-you" element={<ThankYou />} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
