function WebsiteList({ websites }) {
  return (
    <>
      <h2>Monitored Websites ({websites.length})</h2>
      <ul>
        {websites.map((site) => (
          <li key={site._id}>
            <strong>{site.name}</strong> - {site.url}
          </li>
        ))}
      </ul>
    </>
  );
}

export default WebsiteList;
