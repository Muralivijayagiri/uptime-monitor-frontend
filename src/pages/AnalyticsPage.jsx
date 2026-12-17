import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import StatusHistoryChart from "../components/StatusHistoryChart";

function AnalyticsPage() {
  // Read the selected website id from the page URL.
  const { websiteId } = useParams();
  const [website, setWebsite] = useState(null);
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Find this website, then get its recent checks.
    async function loadAnalytics() {
      const websitesResponse = await fetch("http://localhost:5000/websites");
      const websites = await websitesResponse.json();
      const selectedWebsite = websites.find((item) => item._id === websiteId);

      setWebsite(selectedWebsite);

      if (selectedWebsite) {
        const logsResponse = await fetch("http://localhost:5000/logs");
        const allLogs = await logsResponse.json();

        // Keep only the checks that belong to this website.
        const websiteLogs = allLogs
          .filter((log) => log.website_url === selectedWebsite.url)
          .reverse();

        setLogs(websiteLogs);
      }

      setIsLoading(false);
    }

    loadAnalytics();
  }, [websiteId]);

  if (isLoading) {
    return <p>Loading analytics...</p>;
  }

  if (!website) {
    return (
      <section>
        <p>Website not found.</p>
        <Link to="/">Back to websites</Link>
      </section>
    );
  }

  const upChecks = logs.filter((log) => log.status === "UP").length;
  // Uptime is the number of UP checks divided by all checks.
  const uptimePercent = logs.length === 0 ? 0 : Math.round((upChecks / logs.length) * 100);

  return (
    <section>
      <Link to="/" className="back-link">
        Back to websites
      </Link>
      <h2>{website.name}</h2>
      <p>{website.url}</p>

      <h3>Analytics</h3>
      <p>
        Uptime: {uptimePercent}% ({upChecks} of {logs.length} checks were UP)
      </p>

      <h3>Status history</h3>
      <StatusHistoryChart logs={logs} />
    </section>
  );
}

export default AnalyticsPage;
