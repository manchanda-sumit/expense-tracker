import {Header} from "./Header";
import {Sidebar} from "./Sidebar";
import { Outlet } from "react-router";

export const Layout = () => {
    return(
        <div className={"container"}>
            <Header />
            <Sidebar />
            <Outlet />
        </div>
    )
}