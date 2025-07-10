import { Link } from "react-router-dom";
import './header.scss'

export default function Header () {

    const loggedin = false

    return <>
            <header className="navbar">
                <h2 className="message">Cookbook-Recipe App</h2>
                {
                loggedin && <>
                <h2 className="message">Hello, username</h2> 
                <button className="login">Logout</button></>
                }
                {!loggedin && <>
                <Link to='/auth/login' className="login">Login</Link>
                </>}
            
            </header>
    </>
    
}