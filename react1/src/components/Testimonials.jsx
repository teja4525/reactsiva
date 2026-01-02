import useAPI from "../hooks/useAPI";

export default function Testimonials() {
  const users = useAPI("https://jsonplaceholder.typicode.com/users");

  return (
    <section className="section">
      <h2>What Users Say</h2>
      <div className="grid">
        {users.slice(0,3).map(u=>(
          <div key={u.id} className="card">{u.name}<br/>{u.email}</div>
        ))}
      </div>
    </section>
  );
}
