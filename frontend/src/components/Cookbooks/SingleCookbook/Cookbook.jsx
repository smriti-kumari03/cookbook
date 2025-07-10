import "./cookbook.scss";
import DefaultBook from '../../../assets/book2.webp'

export default function SingleCookbook({ book }) {
  return <>
        <div className="cookbook" key={book.id}>
          <div className="book"
                style={{
                  backgroundImage: `url(${book.image_url_display || DefaultBook})`
                }}
          >
            <h4>{book.title}</h4>
            
          </div>
          <div className="details">
            <p>{new Date(book.created).toLocaleDateString()}</p>
            <p>{book.recipes?.length ?? 0} recipes</p>
          </div>
        </div>
      </>
}
