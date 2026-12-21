import PhotoCard from "./PhotoCard";
import Button from "./ui/Button";

const Gallery = (props) => {
    return (
        <>
        <section className="gallery">
            {props.isLoading ? (
                [1,2,3,4].map((item) => (
                    <figure 
                        key={item}
                        className="skeleton-card"
                    />
                ))
            ) : (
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
            title="More Photos" onclick={props.fetchMorePhotos}/>
        </footer>
        </>
    );
};

export default Gallery;