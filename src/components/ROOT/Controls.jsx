import Toggle from "../UI/Toggle";
import Button from "../UI/Button";

const Controls = (props) => {
    return (
        <header className="app-header">
            <Toggle
                title="Make photos grayscale"
                checked={props.grayscale}
                onChange={props.toggleGrayscale}
            />
            <Button
                title="Fetch New Photos"
                onClick={props.fetchNewPhotos}
            />
        </header>
    );
};

export default Controls;