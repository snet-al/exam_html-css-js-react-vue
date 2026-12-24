import React, { useEffect, useState } from "react";
import "../style.css";
import Header from "../components/ui/Header";
import Controls from "../components/Controls";
import Gallery from "../components/Gallery";
import images from "../store/dummyData";

const HomePage = () => {
    const [isGrayscale, setIsGrayscale] = useState(false);
    const [loading, setLoading] = useState(false);
    const [currentPhotos, setCurrentPhotos] = useState([]);
    const [page, setPage] = useState(1);

    const getPhotos = (photos) => {
        const photosCopy = [...photos];
        const randomPhotos = [];
        for (let i = 0; i < 4; i++) {
            const index = Math.floor(Math.random() * photosCopy.length);
            randomPhotos.push(photosCopy.splice(index, 1)[0]);
        }
        return randomPhotos;
    };

    const getNewPhotos = () => {
        setCurrentPhotos(getPhotos(images));
    };

    const getMorePhotos = () => {
        setLoading(true);
        try {
        const nextPage = page + 1;
        const morePhotos = getPhotos(images).map((photo, index) => ({
            ...photo,
            id: `${photo.id}-${currentPhotos.length + index}`,
        }));
        setCurrentPhotos((prevPhotos) => [...prevPhotos, ...morePhotos]);
        setPage(nextPage);
    } finally {
        setLoading(false);
    }
    };
    useEffect(() => {
        getNewPhotos();
    }, []);

    return (
        <main>
                <Header>
                    <Controls
                        grayscale={isGrayscale}
                        toggleGrayscale={() => setIsGrayscale(!isGrayscale)}
                        getNewPhotos={getNewPhotos}
                    />
                </Header>
                    <Gallery
                        photos={currentPhotos}
                        isLoading={loading}
                        isGrayscale={isGrayscale}
                        getMorePhotos={getMorePhotos}
                    />
        </main>
    );
};

export default HomePage;