import "./App.css";
import { Routes, Route } from "react-router-dom";
import Landing from "../src/pages/landing";
import Generate from "./pages/generate";
import Generated from "./pages/generated/generated";

function App() {
  return (
    <Routes>
      <Route index element={<Landing />} />
      <Route path="/generate"  element={<Generate />} />
      <Route path="/generated"  element={<Generated />} />
    </Routes>
  );
}

export default App;
