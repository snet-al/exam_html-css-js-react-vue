import react from "react";
import Button from "../UI/Button";

const Footer = (props) => {
    return (
        <footer className="footer">
            <Button 
                title="More Photos"
                onClick={props.fetchMorePhotos}/>
        </footer>
    );
};

export default Footer;