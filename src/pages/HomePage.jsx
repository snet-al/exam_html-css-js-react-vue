import React, { useState } from "react";
import "../style.css";
import Header from "../components/ui/Header";
import Controls from "../components/Controls";
import Gallery from "../components/Gallery";
import MainLayout from "../layout/MainLayout";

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
            <MainLayout>
                <Header>
                    <Controls
                        grayscale={isGrayscale}
                        toggleGrayscale={() => setIsGrayscale(!isGrayscale)}
                        fetchNewPhotos={fetchNewPhotos}
                    />
                </Header>
                <Gallery
                    photos={photos}
                    isLoading={false}
                    isGrayscale={isGrayscale}
                    fetchMorePhotos={fetchMorePhotos}
                />
            </MainLayout>
        </main>
    );
};

export default HomePage;