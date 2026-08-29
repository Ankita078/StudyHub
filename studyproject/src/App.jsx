import "./dashboard.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WizardChamber from "./components/WizardChamber";
import Explore from "./components/Explore";
import Features from "./components/Features";
import Footer from "./components/Footer";
import HousePage from "./components/HousePage";


function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Hero />
              <WizardChamber />
              <Explore />
              <Features />
              <Footer />


            </>
          }
        />
        <Route
          path="/:houseName"
          element={<HousePage />}
        />
      </Routes>

    </BrowserRouter>

  );
}

export default App;