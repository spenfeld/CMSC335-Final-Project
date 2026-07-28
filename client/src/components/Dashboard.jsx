export default function Dashboard({ events }) {
  const totalHours = events.reduce((sum, e) => sum + (e.hoursServed || 0), 0);
  const totalEvents = events.length;

  const hoursByCategory = events.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + (e.hoursServed || 0);
    return acc;
  }, {});

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <h2>Impact Overview</h2>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-value">{totalHours}</span>
          <span className="stat-label">Hours Served</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{totalEvents}</span>
          <span className="stat-label">Logged Events</span>
        </div>
      </div>

      {totalEvents > 0 && (
        <div className="category-breakdown">
          <h3>Hours by Category</h3>
          <ul>
            {Object.entries(hoursByCategory).map(([category, hours]) => (
              <li key={category}>
                <span className="category-name">{category}</span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${Math.min((hours / totalHours) * 100, 100)}%` }}
                  />
                </div>
                <span className="category-hours">{hours} hrs</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
