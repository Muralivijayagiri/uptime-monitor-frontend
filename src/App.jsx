import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import "./App.css";

function App() {
  const [websites, setWebsites] = useState([]);
  const [logs, setLogs] = useState([]);
  const [selectedSite, setSelectedSite] = useState(null);

  // Load websites and logs once when the page opens
  useEffect(function () {
    fetch("http://localhost:5000/websites")
      .then((res) => res.json())
      .then((data) => setWebsites(data));

    fetch("http://localhost:5000/logs")
      .then((res) => res.json())
      .then((data) => setLogs(data));
  }, []);

  async function handleAdd(event) {
    event.preventDefault();
    const formValues = Object.fromEntries(new FormData(event.target));

    const response = await fetch("http://localhost:5000/add-website", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formValues)
    });

    const data = await response.json();
    setWebsites([...websites, data.website]);
    event.target.reset();
  }

  async function handleDelete(id) {
    await fetch("http://localhost:5000/websites/" + id, {
      method: "DELETE"
    });

    setWebsites(websites.filter(function (site) {
      return site._id !== id;
    }));
  }

  // 1. If a website was clicked, show its chart
  if (selectedSite) {
    const chartData = logs
      .filter((log) => log.website_url === selectedSite.url)
      .reverse()
      .map((log) => ({
        time: new Date(log.timestamp).toLocaleTimeString(),
        latency: parseFloat(log.latency)
      }));

    return (
      <div className="container">
        <button className="back-btn" onClick={() => setSelectedSite(null)}>Back</button>
        <h1>{selectedSite.name}</h1>
        <p>{selectedSite.url}</p>

        <LineChart width={550} height={250} data={chartData}>
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line dataKey="latency" stroke="#2563eb" />
        </LineChart>
      </div>
    );
  }

  // 2. Otherwise, show your normal form and list
  return (
    <div className="container">
      <h1>Uptime Monitor</h1>

      <form className="add-form" onSubmit={handleAdd}>
        <input type="text" name="name" placeholder="Website Name" required />
        <input type="url" name="url" placeholder="https://google.com" required />
        <button type="submit">Add</button>
      </form>

      <h2>Monitored Websites</h2>

      {websites.length === 0 ? (
        <p className="empty">No websites added yet.</p>
      ) : (
        <ul className="website-list">
          {websites.map(function (site) {
            return (
              <li key={site._id} className="website-item">
                <div onClick={() => setSelectedSite(site)}>
                  <strong>{site.name}</strong>
                  <p>{site.url}</p>
                </div>

                <button
                  className="delete-btn"
                  onClick={function () {
                    handleDelete(site._id);
                  }}
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default App;
