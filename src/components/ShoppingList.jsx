const listItems = ["Milk", "Bread", "Eggs", "Cheese", "Butter"];

function Item({ name, isBought }) {
    return (
        <li 
          className="item"
          style={{ textDecoration: isBought ? "line-through" : "none"}}
        >    
         {name}
        </li>
    )
}

export default function ShoppingList() {
    return (
        <div>
            <h2>Shopping List</h2>
            <ul>
            {listItems.map((item) => (
                <Item key={item} name={item} isBought={item === 'Eggs'}/>
            ))}
            </ul>
        </div>
    )

}