import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import AboutPage from "./pages/AboutPage";
import Planets from "./pages/Planets";
import HomePage from "./pages/HomePage";
import Math from "./pages/Math";
import UpdatesPage from "./pages/UpdatesPage";

// Chemistry in Space pages
import SpaceFuels from "./pages/chemistry/SpaceFuels";
import PlanetCompositions from "./pages/chemistry/PlanetCompositions";
import AsteroidElements from "./pages/chemistry/AsteroidElements";
import ReactionsInSpace from "./pages/chemistry/ReactionsInSpace";
import EvaporationInSpace from "./pages/chemistry/EvaporationInSpace";
import CO2ToO2Mars from "./pages/chemistry/CO2ToO2Mars";
import MarsAtmosphere from "./pages/chemistry/MarsAtmosphere";
import OrganicMolecules from "./pages/chemistry/OrganicMolecules";
import WaterInSpace from "./pages/chemistry/WaterInSpace";

//Theories about space
import BigBangTheory from "./pages/theories/BigBangTheory";
import DarkMatterDarkEnergy from "./pages/theories/DarkMatterDarkEnergy";
import StringTheory from "./pages/theories/StringTheory";
import GeneralRelativity from "./pages/theories/GeneralRelativity";
import FermiParadox from "./pages/theories/FermiParadox";

import VoyagerGoldenRecord from "./pages/VoyagerGoldenRecord";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/math" element={<Math />} />
        <Route path="/updates" element={<UpdatesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/planets" element={<Planets />} />

        {/* Chemistry in Space */}
        <Route path="/chemistry/space-fuels" element={<SpaceFuels />} />
        <Route path="/chemistry/planet-compositions" element={<PlanetCompositions />} />
        <Route path="/chemistry/asteroid-elements" element={<AsteroidElements />} />
        <Route path="/chemistry/reactions-in-space" element={<ReactionsInSpace />} />
        <Route path="/chemistry/evaporation-in-space" element={<EvaporationInSpace />} />
        <Route path="/chemistry/co2-to-o2-mars" element={<CO2ToO2Mars />} />
        <Route path="/chemistry/mars-atmosphere" element={<MarsAtmosphere />} />
        <Route path="/chemistry/organic-molecules" element={<OrganicMolecules />} />
        <Route path="/chemistry/water-in-space" element={<WaterInSpace />} />

        {/* Theories about space */}
        <Route path="/theories/big-bang" element={<BigBangTheory />} />
        <Route path="/theories/dark-matter-dark-energy" element={<DarkMatterDarkEnergy />} />
        <Route path="/theories/string-theory" element={<StringTheory />} />
        <Route path="/theories/general-relativity" element={<GeneralRelativity />} />
        <Route path="/theories/fermi-paradox" element={<FermiParadox />} />

        <Route path="/voyager-golden-record" element={<VoyagerGoldenRecord />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

