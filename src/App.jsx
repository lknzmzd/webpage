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
import InstagramAIManager from "./components/tools/InstagramAIManager";

function App() {
  return (
    <BrowserRouter>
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
        <Route path="/tools/instagram-ai-manager" element={<InstagramAIManager />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;