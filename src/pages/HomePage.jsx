import { useEffect, useState } from "react";
import WebsiteForm from "../components/WebsiteForm";
import WebsiteTable from "../components/WebsiteTable";

function HomePage() {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [websites, setWebsites] = useState([]);

  useEffect(() => {
    // Load the saved websites when the home page opens.
    async function loadWebsites() {
      const response = await fetch("http://localhost:5000/websites");
      const savedWebsites = await response.json();
      setWebsites(savedWebsites);
    }

    loadWebsites();
  }, []);

  async function handleAddWebsite(event) {
    event.preventDefault();

    // Send the form values to the backend.
    const response = await fetch("http://localhost:5000/add-website", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, url }),
    });

    const result = await response.json();
    // Add the saved website to the table without reloading the page.
    setWebsites((currentWebsites) => [...currentWebsites, result.website]);
    setName("");
    setUrl("");
  }

  return (
    <>
      <section>
        <h2>Add a Website</h2>
        <WebsiteForm
          name={name}
          url={url}
          onNameChange={setName}
          onUrlChange={setUrl}
          onSubmit={handleAddWebsite}
        />
      </section>

      <section>
        <h2>Websites</h2>
        <WebsiteTable websites={websites} />
      </section>
    </>
  );
}

export default HomePage;
