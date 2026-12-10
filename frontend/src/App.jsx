import { useState } from "react";
import Sidebar from "./components/sidebar";
import Dashboard from "./components/dashboard";
import Vault from "./components/vault";
import Login from "./components/login";
import Register from "./components/register";
import "./App.css";

//layout of page
function App() {
  //check if users logged in and show login/reg page
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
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

  //if users not logged in display login or reg pages
  if (!isLoggedIn){
    if(showRegister){
    return(
      <Register 
      onRegister= {() => setShowRegister(false)}
      onBackToLogin={() => setShowRegister(false)}/>
    );
  }

  return(
    <Login 
    onLogin={() => setIsLoggedIn(true)}
    onShowRegister={() => setShowRegister(true)}/>
  );
}

//after login show main app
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
