import { BrowserRouter, Link, useRoutes} from "react-router-dom";
import FavPage from "../pages/FavPage";
import HomePage from "../pages/HomePage";

const routes = [
    {
        path: "/",
        element: <HomePage />
    },
    {
        path: "/favorites",
        element: <FavPage />
    }
];

const AppRoutes = () => {
    return useRoutes(routes);
};

const Router = () => {
    return (
        <BrowserRouter>
            <Link to="/">Home </Link>
            <Link to="/favorites">Favorites</Link>
            <AppRoutes />
        </BrowserRouter>
    );
};

export default Router;