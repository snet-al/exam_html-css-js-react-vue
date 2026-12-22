import Toggle from "./ui/Toggle";
import Button from "./ui/Button";

const Controls = (props) => {
    return (
        <>
            <Toggle
                title="Make photos grayscale"
                checked={props.grayscale}
                onChange={props.toggleGrayscale}
            />
            <Button
                title="Fetch New Photos"
                onClick={props.fetchNewPhotos}
            />
        </>
    );
};

export default Controls;