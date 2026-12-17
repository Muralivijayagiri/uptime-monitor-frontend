import { Link } from "react-router-dom";

function WebsiteTable({ websites }) {
  return (
    <table className="website-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Website URL</th>
        </tr>
      </thead>
      <tbody>
        {websites.length === 0 ? (
          <tr>
            <td colSpan="2">No websites have been added yet.</td>
          </tr>
        ) : (
          websites.map((website) => (
            <tr key={website._id}>
              <td>
                <Link className="website-link" to={`/websites/${website._id}`}>
                  {website.name}
                </Link>
              </td>
              <td>
                <Link className="website-link" to={`/websites/${website._id}`}>
                  {website.url}
                </Link>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default WebsiteTable;
