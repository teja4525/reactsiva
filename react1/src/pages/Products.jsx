import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div className="grid gap-4 p-6 md:grid-cols-3">
      {products.map(p => (
        <Link key={p.id} to={`/products/${p.id}`} className="border p-3 rounded">
          <h3>{p.title}</h3>
        </Link>
      ))}
    </div>
  );
}
