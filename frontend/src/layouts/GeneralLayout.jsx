import {Outlet} from "react-router"
import Header from "../components/Header/Header"

export default function GeneralLayout () {
    return <>
                <Header/>
                <Outlet/>
        </>
}