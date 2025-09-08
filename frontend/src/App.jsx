import React, { useState, useEffect } from "react";
import LoginPage from "./Pages/LoginPage";
import RetailerPage from "./Pages/RetailerPage";
import { Route, Routes } from "react-router-dom";
// import Loader from "./Components/Loader";

function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<RetailerPage />} />
      </Routes>
    </>
  );
}

export default App;
