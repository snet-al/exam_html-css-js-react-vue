import {useRoutes} from "react-router-dom";
import FavPage from "../pages/FavPage";
import HomePage from "../pages/HomePage";
import MainLayout from "../layout/MainLayout";

const routes = [
    {
        element: <MainLayout />,
        children: [
            {path: "/", element: <HomePage />},
            {path: "/favorites", element: <FavPage />},
        ],
    },

];
const Router = () => {
    return useRoutes(routes);
};

export default Router;