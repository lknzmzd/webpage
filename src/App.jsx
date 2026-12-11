import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Tools from "./pages/Tools";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import RobotLogParser from "./pages/RobotLogParser";
import Observer from "./pages/Observer";
import InMoovPage from "./pages/InMoovPage";
import CompactRobotPage from "./pages/CompactRobotPage";
import SmartChessBoardPage from "./pages/SmartChessBoardPage";
import InstagramAIManagerTool from "./components/tools/InstagramAIManager";
import WarehousePet from "./pages/WarehousePet";
import TradingDesk from "./pages/TradingDesk";
import Jarvis from "./pages/Jarvis";
import InstagramAIManager from "./pages/InstagramAIManager";
import DigitalHub from "./pages/DigitalHub";
import ScrollToTop from "./components/ScrollToTop";
import RouteSEO from "./components/RouteSEO";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteSEO />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/tools/robot-log-parser" element={<RobotLogParser />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/projects/observer" element={<Observer />} />
        <Route path="/projects/inmoov" element={<InMoovPage />} />
        <Route path="/projects/compact-robot" element={<CompactRobotPage />} />
        <Route path="/projects/smart-chess-board" element={<SmartChessBoardPage />} />
        <Route path="/tools/instagram-ai-manager" element={<InstagramAIManagerTool />} />
        <Route path="/projects/warehouse-pet" element={<WarehousePet />} />
        <Route path="/projects/trading-desk" element={<TradingDesk />} />
        <Route path="/projects/jarvis" element={<Jarvis />} />
        <Route path="/projects/instagram-ai-manager" element={<InstagramAIManager />} />
        <Route path="/projects/digital-hub" element={<DigitalHub />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;