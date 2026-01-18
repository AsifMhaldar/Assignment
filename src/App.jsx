import { useState } from "react"
import { Routes, Route } from "react-router-dom"
import Welcome from "./pages/Welcome";
import Login from "./pages/Login"
import Account from "./pages/Account";
import CreateAccount from "./pages/CreateAccount";

function App() {
  
  return (
    <>
      <Routes>
        <Route path="/" element={<Welcome/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/account" element={<Account/>}/>
        <Route path="/create-account" element={<CreateAccount/>}/>
      </Routes>
    </>
  )
}

export default App
