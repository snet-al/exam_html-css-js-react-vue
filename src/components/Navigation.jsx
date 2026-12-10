import {Link} from 'react-router-dom';

const Navigation = () => {
    return (
            <nav>
                <Link to="/">Home </Link>
                <Link to="/favorites">Favorites</Link>
            </nav>
    );
};

export default Navigation; 