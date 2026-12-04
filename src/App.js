import React from "react";
import "./style.css";
import {useState, useEffect} from "react";
import Controls from "./components/ROOT/Controls";
import Footer from "./components/ROOT/Footer";
import Gallery from "./components/ROOT/Gallery";
import Header from "./components/ROOT/Header";

function App() {
  const [isGrayscale, setIsGrayscale] = useState(false);
  const [photos, setPhotos] = useState([]);

  const getToggleGrayscale = () => {
    setIsGrayscale(!isGrayscale);
  };
  const getNewPhotos = () => {

  };
  const getMorePhotos = () => {

  };
  useEffect(() => {
    const getPhotos = async (n = 4) => {
      try {
        const res = await fetch(`https://picsum.photos/v2/list?page=1&limit=${n}`);
        const data = await res.json();
        setPhotos(data);
    } catch (error) {
      console.log("Error happened", error);
    }
  };
    getPhotos();
  }, []);

  return (
    <main className="container">
      <Header />
      <Controls 
        isGrayscale={isGrayscale}
        toggleGrayscale={getToggleGrayscale}
        fetchNewPhotos={getNewPhotos}
      />
      <Gallery
        photos={photos}
        isGrayscale={isGrayscale}
      />
      <Footer 
        fetchMorePhotos={getMorePhotos}
      />
    </main>
  );
};

export default App;