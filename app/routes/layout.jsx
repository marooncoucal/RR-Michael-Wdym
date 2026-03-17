import { Outlet } from "react-router";
import TopMenu from "../components/organisms/top-menu";
import Footer from "../components/organisms/footer";

export default function Layout(){
    return(
        <>
            <header><TopMenu /></header>
            <main className="pt-[5rem] font-lato">
                <Outlet />
            </main>
            <footer><Footer /></footer>
        </>
    )
}