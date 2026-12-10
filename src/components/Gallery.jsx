import react from "react";
import PhotoCard from "./PhotoCard";
import SkeletonCard from "./SkeletonCard";

const Gallery = (props) => {
    return (
        <section className="gallery">
            {props.isLoading ? (<SkeletonCard />) : (
                props.photos.map((photo) => (
                    <PhotoCard 
                        key={photo.id}
                        imgSrc={photo.download_url}
                        imgAlt={`Photo by ${photo.author}`}
                        authorName={photo.author}
                        authorLink={photo.url}
                        isGrayscale={props.isGrayscale}
                    />
                ))
            )}
        </section>
    );
};

export default Gallery;