import PhotoCard from "./PhotoCard";
import Button from "./ui/Button";

const skeletonCards = [];
    for (let i=0; i<4; i++){
        skeletonCards.push(
            <figure key={i} className="skeleton-card"/>
        );
    }

const Gallery = (props) => {
    return (
        <>
        <section className="gallery">
            {props.isLoading ? (skeletonCards) : (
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
        <footer className="footer">
        <Button
            title="More Photos" onClick={props.getMorePhotos}/>
        </footer>
        </>
    );
};

export default Gallery;