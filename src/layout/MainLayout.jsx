import Header from "../components/ui/Header";
import { Outlet } from "react-router-dom";

const MainLayout = () =>{
    return (
        <>
            <Header>
                <h2>Photo Fetcher</h2>
            </Header>
            <Outlet />
        </>
    );
};

export default MainLayout;