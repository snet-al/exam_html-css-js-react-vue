import "./style.css";
import HomePage from "./pages/HomePage";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import FavPage from "./pages/FavPage"; 

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/favorites" element={<FavPage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;  
