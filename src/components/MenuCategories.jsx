const menu = [
  { category: "Fruits", items: ["Apple", "Banana", "Orange"] },
  { category: "Vegetables", items: ["Carrot", "Spinach"] }
];

export default function MenuCategories() {
    return (
        <div>
            <h2>Menu Categories</h2>
            {menu.map((section) => (
                <div key={section.category}>
                    <h3>{section.category}</h3>
                    <ul>
                        {section.items.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    )
}