import './cookbooks.scss'
import SingleCookbook from '../SingleCookbook/Cookbook'

export default function Cookbooks ({cookbooks}) {
    return <>
        <div className="cookbooks-container">
        <h2 className='main-title'>Cookbooks</h2>
        {
        cookbooks.map((book) => (
        <SingleCookbook book={book}/>
            ))
        }
        </div>
    </>
}