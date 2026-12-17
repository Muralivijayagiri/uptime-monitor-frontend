import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import AnalyticsPage from "./pages/AnalyticsPage";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <BrowserRouter>
      <main className="app">
        <h1>Simple Uptime Monitor</h1>

        {/* These routes show the websites page and the analytics page. */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/websites/:websiteId" element={<AnalyticsPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
