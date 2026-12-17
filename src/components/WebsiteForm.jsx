function WebsiteForm({ name, url, onNameChange, onUrlChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="website-form">
      <input
        type="text"
        placeholder="Website Name (e.g. Google)"
        value={name}
        onChange={(event) => onNameChange(event.target.value)}
        required
        className="website-input"
      />

      <input
        type="url"
        placeholder="https://google.com"
        value={url}
        onChange={(event) => onUrlChange(event.target.value)}
        required
        className="website-input"
      />

      <button type="submit" className="add-button">
        Add Website
      </button>
    </form>
  );
}

export default WebsiteForm;
