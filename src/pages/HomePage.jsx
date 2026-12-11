import React, { useEffect, useState } from "react";
import "../style.css";
import Controls from "../components/Controls";
import Gallery from "../components/Gallery";
import Footer from "../components/ui/Footer";
import Button from "../components/ui/Button";
import getPhotos from "../service/getPhotos"; 

const HomePage = () => {
    const [isGrayscale, setIsGrayscale] = useState(false);
    const [loading, setLoading] = useState(false);
    const [photos, setPhotos] = useState([]);
    const [page, setPage] = useState(1);

    const fetchNewPhotos = async () => {
        setLoading(true);
        try {
            const randomPage = Math.floor(Math.random() * 10) + 1;
            const data = await getPhotos(randomPage, 4);
            setPhotos(data);
            setPage(randomPage);
        } finally{
            setLoading(false);
        }
    };

    const fetchMorePhotos = async () => {
        setLoading(true);
        try {
        const nextPage = page + 1;
        const morePhotos = await getPhotos(nextPage, 4);
        setPhotos((prevPhotos) => [...prevPhotos, ...morePhotos]);
        setPage(nextPage);
    } finally {
        setLoading(false);
    }
    };
    useEffect(() => {
        fetchNewPhotos();
    }, []);

    return (
        <main className="container">
            <Controls
                grayscale={isGrayscale}
                toggleGrayscale={() => setIsGrayscale(!isGrayscale)}
                fetchNewPhotos={fetchNewPhotos}
            />
            <Gallery
                photos={photos}
                isLoading={loading}
                isGrayscale={isGrayscale}
            />
            <Footer>
                <Button 
                title="More Photos"
                onClick={fetchMorePhotos}
                />
            </Footer>
        </main>
    );
};

export default HomePage;