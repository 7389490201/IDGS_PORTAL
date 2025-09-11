import React, { useState, useEffect } from "react";
import LoginPage from "./Pages/LoginPage";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./Pages/RetailerPage/Dashboard";
import MpeDistric from "./Pages/RetailerPage/MpeDistric";
import Gumasta from "./Pages/RetailerPage/Gumasta";
import Samagra from "./Pages/RetailerPage/Samagra";
import FoodLicence from "./Pages/RetailerPage/FoodLicence";
import IncomeForm from "./Pages/Form/IncomeForm";
import Domicileform from "./Pages/Form/DomicileForm";
import CastForm from "./Pages/Form/CastForm";
// import Loader from "./Components/Loader";

function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/mpedistric" element={<MpeDistric />} />
        <Route path="/gumasta" element={<Gumasta />} />
        <Route path="/samagra" element={<Samagra />} />
        <Route path="/food-licence" element={<FoodLicence />} />
        <Route path="/mpedistric/income-form" element={<IncomeForm />} />
        <Route path="/mpedistric/domicile-form" element={<Domicileform />} />
        <Route path="/mpedistric/cast-form" element={<CastForm />} />

      </Routes>
    </>
  );
}

export default App;
