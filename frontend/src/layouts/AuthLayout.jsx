import {Outlet} from "react-router"
import Sidebar from "../components/AuthSidebar/Sidebar"

export default function AuthLayout () {
    return <>
                <Sidebar/>
                <Outlet/>
        </>
}