import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import Landing from "./pages/landing";
import Generate from "./pages/generate";
import Generated from "./pages/generated/generated";
import { AnimatePresence } from "framer-motion";
import Team from "./pages/team";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route index element={<Landing />} />
        <Route path="/generate" element={<Generate />} />
        <Route path="/generated" element={<Generated />} />
        <Route path="/team" element={<Team />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return <AnimatedRoutes />;
}

export default App;
