const books = ["React Basics", "Learning TypeScript", "Advanced JavaScript"];

export default function BookList() {
    return (
        <div>
            <h2>Book List</h2>
            <ol>
            {books.map((item) => (
                <li key={item}>{item}</li>
            ))}
            </ol>
        </div>
    )
}