import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Signup from "./Signup";
import Login from "./Login";
import Profile from "./Profile";
import "./App.css";

function App() {
  const [userEmail, setUserEmail] = useState(null);

  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/login" />}
          />

          <Route
            path="/signup"
            element={<Signup />}
          />

          <Route
            path="/login"
            element={<Login setUserEmail={setUserEmail} />}
          />

          <Route
            path="/profile"
            element={
              userEmail ? (
                <Profile email={userEmail} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
