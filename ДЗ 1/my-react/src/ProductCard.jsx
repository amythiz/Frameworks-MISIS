function ProductCard({ id, title, price, inStock, onSelect }) { 
  return ( 
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}> 
      <h3>{title}</h3> 
      <p>Цена: {price}$</p> 
      <p>{inStock ? "В наличии" : "Нет в наличии"}</p> 
 
      <button onClick={() => onSelect(id)}>Купить</button> 
    </div> 
  ); 
} 
 
export default ProductCard; 