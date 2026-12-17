function StatusHistoryChart({ logs }) {
  if (logs.length === 0) {
    return <p>No status checks have been recorded yet.</p>;
  }

  return (
    <>
      {/* Each colored bar represents one website check. */}
      <div className="history-chart" aria-label="Website check history">
        {logs.map((log) => (
          <div
            key={log._id}
            className={
              log.status === "UP" ? "history-bar status-up" : "history-bar status-down"
            }
            title={`${log.status} at ${new Date(log.timestamp).toLocaleString()}`}
          />
        ))}
      </div>

      <p className="chart-legend">
        <span className="status-up">Green = UP</span>
        <span className="status-down">Red = DOWN</span>
      </p>
      <p className="chart-note">Oldest check is on the left. Newest check is on the right.</p>
    </>
  );
}

export default StatusHistoryChart;
