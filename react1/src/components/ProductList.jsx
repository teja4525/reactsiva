import useAPI from "../hooks/useAPI";
import "../styles/products.css";

export default function ProductList() {
  const products = useAPI("https://fakestoreapi.com/products");

  return (
    <section className="section">
      <h2>Product List (API)</h2>

      <div className="product-grid">
        {products.slice(0,6).map(p=>(
          <div key={p.id} className="product-card">
            <img src={p.image} alt="" />
            <h4>{p.title}</h4>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
