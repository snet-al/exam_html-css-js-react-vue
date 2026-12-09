import react from "react";

const Toggle = ({title, checked, onChange}) => {
    return (
        <fieldset className="toggle-container">
            <label className="switch">
                <input type="checkbox" id="grayscale" onChange={onChange} checked={checked}/>
                <span className="slider"></span>
            </label>
            <span>{title}</span>
        </fieldset>
    );
};

export default Toggle;