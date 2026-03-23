import ProductCard from "./ProductCard"; 
 
function ProductList({ products, onSelectProduct }) { 
  return ( 
    <div> 
      {products.map((product) => ( 
        <ProductCard 
          key={product.id} 
          id={product.id} 
          title={product.name} 
          price={product.price} 
          inStock={product.inStock} 
          onSelect={onSelectProduct} 
        /> 
      ))} 
    </div> 
  ); 
} 
 
export default ProductList; 