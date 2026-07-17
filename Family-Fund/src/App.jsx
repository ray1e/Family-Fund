import { Routes, Route } from "react-router-dom";
import Header from "../src/components/Header.jsx";
import Home from "./pages/Home.jsx";

function App() {
  return (
    <div>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
    </div>
  );
}

export default App;
