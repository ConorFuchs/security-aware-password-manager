import "./sidebar.css";
import {
  LayoutDashboard,
  KeyRound,
  ShieldCheck,
  Key,
  Settings,
  Shield,
} from "lucide-react";

//adding some navigation on sidebar
const navigationItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Password Vault", icon: KeyRound },
  { label: "Risk Assessment", icon: ShieldCheck },
  { label: "Password Generator", icon: Key },
];
//sidebar function, gonna be used for navigating the app
function Sidebar({activePage, setActivePage}) {
  return (
    <aside className="sidebar">
      {/*logo and details for the sidebar */}
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Shield size={25} />
        </div>
        <div>
          <h2>ProteccPassword</h2>
          <p>Your passwords. Your security.</p>
        </div>
      </div>

      {/*main navlinks */}
      <nav className="sidebar-navigation">
        <p className="navigation-heading">MENU</p>

        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.label;
          const isAvailable = item.label === "Dashboard" || item.label === "Password Vault";
          return (
            <button
            type="button"
            className={`navigation-item ${isActive ? "active" : ""}`}
            key={item.label}
            onClick={() => {
                if(isAvailable){
                    setActivePage(item.label);
                }
            }}
            disabled ={!isAvailable}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/*settings nav */}
      <div className="sidebar-bottom">
        <div className="navigation-item">
          <Settings size={20} />
          <span>Settings</span>
        </div>
        <p className="sidebar-version">ProteccPassword</p>
      </div>
    </aside>
  );
}

export default Sidebar;