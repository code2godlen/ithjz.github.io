import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HeroSelect } from "@/pages/HeroSelect";
import { Battle } from "@/pages/Battle";
import { Result } from "@/pages/Result";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HeroSelect />} />
        <Route path="/battle" element={<Battle />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </Router>
  );
}
