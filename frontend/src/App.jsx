/**
 * Root application component.
 *
 * Phase 0 note: this is a placeholder screen only, confirming the
 * scaffold runs end-to-end. Routing (react-router-dom is already
 * installed) and real pages (Home, Translate, History, About) will be
 * added in later phases — see src/pages/ for where those will live.
 */
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Translate from "./pages/Translate";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/translate" element={<Translate />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;