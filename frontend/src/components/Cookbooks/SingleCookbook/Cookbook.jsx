import './cookbook.scss'

export default function Cookbook(){

    return <div className='cookbooks-container'>
        <div className='cookbook'>
            <div className='book'>
                <h4>My Recipe Book</h4>
                <p>Author Name</p>
            </div>
            <div className='details'>
                <p>06/07/2025</p>
                <p>2k</p>
            </div>
        </div>
    </div>
}