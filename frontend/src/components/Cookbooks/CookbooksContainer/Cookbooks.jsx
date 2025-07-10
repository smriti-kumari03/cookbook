import './cookbooks.scss'
import SingleCookbook from '../SingleCookbook/Cookbook'

export default function Cookbooks ({cookbooks}) {
    return <div className="cookbooks-container">
        <h2>Cookbooks</h2>
        <SingleCookbook cookbooks={cookbooks}/>
    </div>
}