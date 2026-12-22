import Header from "../components/ui/Header";

const MainLayout = ({children}) =>{
    return (
        <>
            <Header>
                <h2>Photo Fetcher</h2>
            </Header>
            {children}
        </>
    );
}

export default MainLayout;