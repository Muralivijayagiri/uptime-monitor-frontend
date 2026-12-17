import { useEffect, useState } from "react";
import "./App.css";
import LogsTable from "./components/LogsTable";
import WebsiteForm from "./components/WebsiteForm";
import WebsiteList from "./components/WebsiteList";

function App() {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [websites, setWebsites] = useState([]);
  const [logs, setLogs] = useState([]);

  async function loadData() {
    const websitesResponse = await fetch("http://localhost:5000/websites");
    const websitesData = await websitesResponse.json();
    setWebsites(websitesData);

    const logsResponse = await fetch("http://localhost:5000/logs");
    const logsData = await logsResponse.json();
    setLogs(logsData);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleAddWebsite(event) {
    event.preventDefault();

    const newWebsite = { name, url };

    await fetch("http://localhost:5000/add-website", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newWebsite),
    });

    setName("");
    setUrl("");
    loadData();
  }

  return (
    <main className="app">
      <h1>Simple Uptime Monitor</h1>

      <WebsiteForm
        name={name}
        url={url}
        onNameChange={setName}
        onUrlChange={setUrl}
        onSubmit={handleAddWebsite}
      />

      <WebsiteList websites={websites} />

      <LogsTable logs={logs} onRefresh={loadData} />
    </main>
  );
}

export default App;
