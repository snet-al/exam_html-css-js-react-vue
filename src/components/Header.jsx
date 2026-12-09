import Navigation from "./Navigation";

const Header = (props) => {
    return (
        <header className="app-header">
            {props.children}
            <Navigation />
        </header>
    );
};

export default Header; 