import "./style.css";
import HomePage from "./pages/HomePage";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Navigation from "./components/Navigation";
import FavPage from "./pages/FavPage"; 

function App() {
  return (
    <BrowserRouter>
    <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/favorites" element={<FavPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;  
