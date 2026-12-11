import React from "react";
import Header from "../components/ui/Header";
import Navigation from "../components/Navigation";

const MainLayout = ({children}) =>{
    return (
        <>
            <Header>
                <h2>Photo Fetcher</h2>
                <Navigation />
            </Header>
            {children} 
        </>
    );
}

export default MainLayout;