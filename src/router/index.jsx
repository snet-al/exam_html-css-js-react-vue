import {useRoutes} from "react-router-dom";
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
const Router = () => {
    return useRoutes(routes);
};

export default Router;