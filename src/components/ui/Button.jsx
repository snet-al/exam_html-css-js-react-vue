import react from "react";

const Button = ({title, onClick}) => {
    return (
        <button type="button" onClick={onClick} className="fetch-btn">
        {title}
        </button>
    );
};
export default Button;  