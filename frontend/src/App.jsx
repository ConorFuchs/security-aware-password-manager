import { useState } from "react";
import Sidebar from "./components/sidebar";
import Dashboard from "./components/dashboard";
import Vault from "./components/vault";
import "./App.css";

//layout of page
function App() {

  //track the active page 
  const [activePage, setActivePage] = useState("Dashboard");

  //display the selected page
  const renderPage = () => {
    switch (activePage) {
      case "Password Vault":
        return <Vault />;
      case "Dashboard":
      default:
        return <Dashboard />;
    }
  };
  return (
    <div className="app-layout">
      <Sidebar 
      activePage={activePage}
      setActivePage={setActivePage}
      />

      <main className="app-main">
        {renderPage()}

      </main>
    </div>
  );
}

export default App
