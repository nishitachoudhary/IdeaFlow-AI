import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import IdeaBoard from "./pages/IdeaBoard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app" element={<IdeaBoard />} />
      </Routes>
    </Router>
  );
}

export default App;
