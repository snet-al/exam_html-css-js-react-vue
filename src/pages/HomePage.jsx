import React, { useState } from "react";
import "../style.css";

import Header from "../components/ui/Header";
import Controls from "../components/Controls";
import Gallery from "../components/Gallery";
import Footer from "../components/ui/Footer";
import Button from "../components/ui/Button";

const HomePage = () => {
    const [isGrayscale, setIsGrayscale] = useState(false);

    const photos = [
        {
            id: 1,
            download_url: "https://picsum.photos/id/12/800/600",
            author: "Lukas Budimaier",
            url: "https://unsplash.com/photos/pwaaqfoMibl"
        },
        {
            id: 2,
            download_url: "https://picsum.photos/id/25/800/600",
            author: "Lukas Budimaier",
            url: "https://unsplash.com/photos/pwaaqfoMibl"
        },
        {
            id: 3,
            download_url: "https://picsum.photos/id/28/800/600",
            author: "Lukas Budimaier",
            url: "https://unsplash.com/photos/pwaaqfoMibl"
        },
        {
            id: 4,
            download_url: "https://picsum.photos/id/29/800/600",
            author: "Lukas Budimaier",
            url: "https://unsplash.com/photos/pwaaqfoMibl"
        }
    ];

    const fetchNewPhotos = () => {
        console.log("Fetch New Photos clicked");
    };

    const fetchMorePhotos = () => {
        console.log("More Photos clicked");
    };

    return (
        <main>
            <Header>
                <h2>Photo Fetcher</h2>
            </Header>

            <Controls
                grayscale={isGrayscale}
                toggleGrayscale={() => setIsGrayscale(!isGrayscale)}
                fetchNewPhotos={fetchNewPhotos}
            />

            <Gallery
                photos={photos}
                isLoading={false}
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