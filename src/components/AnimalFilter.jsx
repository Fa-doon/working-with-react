const animals = ["Cat", "Dog", "Elephant", "Cow", "Eagle"];

export default function AnimalFilter() {
    return (
        <div>
            <h2>Animals Starting with E</h2>
            <ol>
            {animals.filter((item) => item.startsWith('E')).map((item) => (
                <li key={item}>{item}</li>
            ))}
            </ol>
        </div>
    )
}