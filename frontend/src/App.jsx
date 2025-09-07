import React, { useState, useEffect } from "react";
import LoginPage from "./Pages/LoginPage";
// import Loader from "./Components/Loader";

function App() {
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   setTimeout(() => {
  //     setLoading(false);
  //   }, 3000); // API call complete hone tak loader dikhayega
  // }, []);

  return (
    <>
      {/* {loading ? <Loader /> : <Header />} */}
      <LoginPage />
    </>
  );
}

export default App;
