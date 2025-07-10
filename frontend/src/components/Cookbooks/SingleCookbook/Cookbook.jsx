import "./cookbook.scss";

export default function Cookbooks({ cookbooks }) {
  return (
    <div className="cookbooks-container">
      {cookbooks.map((book) => (
        <div className="cookbook" key={book.id}>
          <div className="book">
            <h4>{book.title}</h4>
            <p>{book.user}</p>
          </div>
          <div className="details">
            <p>{new Date(book.created).toLocaleDateString()}</p>
            <p>{book.recipes?.length ?? 0} recipes</p>
          </div>
        </div>
      ))}
    </div>
  );
}
