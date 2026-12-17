function LogsTable({ logs, onRefresh }) {
  return (
    <section className="logs-section">
      <h2>
        Recent Ping Logs{" "}
        <button onClick={onRefresh} className="refresh-button">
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
          {logs.map((log) => (
            <tr key={log._id}>
              <td>{log.website_url}</td>
              <td className={log.status === "UP" ? "status-up" : "status-down"}>
                {log.status}
              </td>
              <td>{log.latency}</td>
              <td>{new Date(log.timestamp).toLocaleTimeString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default LogsTable;
