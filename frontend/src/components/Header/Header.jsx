import { Link } from "react-router-dom";
import './header.scss'
import { useNavigate } from "react-router-dom";

export default function Header () {
    const navigate = useNavigate()

    const loggedin = false

    return <>
            <header className="navbar">
                <h2 className="message" onClick={()=>navigate('')} style={{cursor: 'pointer'}}>Cookbook-Recipe App</h2>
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