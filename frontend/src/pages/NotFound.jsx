import './notFound.scss'
import NOtFound from '../assets/404.jpg'

const NotFound = () => {
    return (
            <h1 className="not-found-page"><img src={NOtFound} alt='404'/> The page you&apos;re looking for does not exist</h1>
    )
}

export default NotFound
