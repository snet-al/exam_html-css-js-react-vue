import React, { useEffect, useState } from "react";
import "../style.css";
import Controls from "../components/Controls";
import Gallery from "../components/Gallery";
import Footer from "../components/ui/Footer";
import Button from "../components/ui/Button";
import dummyData from "../store/dummyData";

const HomePage = () => {
    const [isGrayscale, setIsGrayscale] = useState(false);
    const [loading, setLoading] = useState(false);
    const [photos, setPhotos] = useState([]);
    const [page, setPage] = useState(1);

    const getPhotos = (photo) => {
        const randomPhoto = [...photo].sort(() => Math.random() - 0.5);
        return randomPhoto.slice(0, 4);
    };

    const fetchNewPhotos = () => {
        setLoading(true);
        const randomPage = Math.floor(Math.random() * 10) + 1;
        setPhotos(getPhotos(dummyData));
        setPage(randomPage);
        setLoading(false);
    };

    const fetchMorePhotos = () => {
        setLoading(true);
        const nextPage = page + 1;
        const morePhotos = getPhotos(dummyData).map((props, index) => ({
            ...props,
            id: `${props.id}-${photos.length + index}`,
        }));
        setPhotos((prevPhotos) => [...prevPhotos, ...morePhotos]);
        setPage(nextPage);
        setLoading(false);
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