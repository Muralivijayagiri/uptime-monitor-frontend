import { useState, useEffect } from "react";
import "./App.css";

function App() {

  // 1. State variables to hold input fields and database lists
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [websites, setWebsites] = useState([]);
  const [logs, setLogs] = useState([]);

  // 2. Function to fetch websites and logs from your Express backend
  async function loadData() {
    // Get websites
    const websitesResponse = await fetch("http://localhost:5000/websites");
    const websitesData = await websitesResponse.json();
    setWebsites(websitesData);

    // Get logs
    const logsResponse = await fetch("http://localhost:5000/logs");
    const logsData = await logsResponse.json();
    setLogs(logsData);
  }

  // 3. Load the data automatically when the page first opens
  useEffect(function () {
    loadData();
  }, []);

  // 4. Function to send a new website to your Express backend
  async function handleAddWebsite(event) {
    event.preventDefault(); // Stops the browser from reloading the page

    const newWebsite = {
      name: name,
      url: url
    };

    await fetch("http://localhost:5000/add-website", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newWebsite)
    });

    // Clear the input boxes and reload the lists
    setName("");
    setUrl("");
    loadData();
  }

  return (
    <div className="app">
      <h1>Simple Uptime Monitor</h1>

      {/* FORM TO ADD A WEBSITE */}
      <form onSubmit={handleAddWebsite} className="website-form">
        <input
          type="text"
          placeholder="Website Name (e.g. Google)"
          value={name}
          onChange={function (event) {
            setName(event.target.value);
          }}
          required
          className="website-input"
        />

        <input
          type="url"
          placeholder="https://google.com"
          value={url}
          onChange={function (event) {
            setUrl(event.target.value);
          }}
          required
          className="website-input"
        />

        <button type="submit" className="add-button">
          Add Website
        </button>
      </form>

      {/* LIST OF MONITORED WEBSITES */}
      <h2>Monitored Websites ({websites.length})</h2>
      <ul>
        {websites.map(function (site) {
          return (
            <li key={site._id}>
              <strong>{site.name}</strong> - {site.url}
            </li>
          );
        })}
      </ul>

      {/* TABLE OF RECENT LOGS */}
      <div className="logs-section">
        <h2>
          Recent Ping Logs{" "}
          <button onClick={loadData} className="refresh-button">
            Refresh
          </button>
        </h2>

        <table className="logs-table">
          <thead>
            <tr>
              <th>Website URL</th>
              <th>Status</th>
              <th>Latency</th>
              <th>Checked At</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(function (log) {
              return (
                <tr key={log._id}>
                  <td>{log.website_url}</td>
                  <td className={log.status === "UP" ? "status-up" : "status-down"}>
                    {log.status}
                  </td>
                  <td>{log.latency}</td>
                  <td>{new Date(log.timestamp).toLocaleTimeString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
