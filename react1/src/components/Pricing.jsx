export default function Pricing() {
  return (
    <section className="section">
      <h2>Pricing Plans</h2>

      <div className="grid">
        <div className="card">
          <h3>Basic</h3>
          <p>$9 / month</p>
        </div>

        <div className="card highlight">
          <h3>Pro</h3>
          <p>$29 / month</p>
        </div>

        <div className="card">
          <h3>Enterprise</h3>
          <p>Custom</p>
        </div>
      </div>
    </section>
  );
}
