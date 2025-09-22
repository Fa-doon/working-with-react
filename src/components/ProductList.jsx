const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Headphones", price: 200 },
  { id: 3, name: "Mouse", price: 50 }
];

function Product({ name, price }) {
    return (
    <li style={{ color: price > 500 ? "red" : "black"}}>
      {name} - ${price}
    </li>
    )
}

export default function ProductList() {
    return (
        <div>
            <h2>Product List</h2>
            <ul>
            {products.map((product) => (
                <Product key={product} name={product.name} price={product.price} />
            ))}
            </ul>
        </div>
    )
}