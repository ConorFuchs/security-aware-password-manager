import { ShieldCheck, KeyRound, AlertTriangle, ShieldAlert } from "lucide-react";
import { securityStats, recommendations } from "../data/testData";
import "./dashboard.css";

//dashboard function, has the stat cards from the test data displaying
function Dashboard() {
  const statCards = [
    {
      title: "Total Passwords",
      value: securityStats.total,
      icon: KeyRound,
      colour: "blue",
    },
    {
      title: "Weak Passwords",
      value: securityStats.weak,
      icon: AlertTriangle,
      colour: "orange",
    },
    {
      title: "Reused Passwords",
      value: securityStats.reused,
      icon: ShieldAlert,
      colour: "red",
    },
    {
      title: "Compromised",
      value: securityStats.compromised,
      icon: ShieldAlert,
      colour: "purple",
    },
  ];

  //render the dashboards layout and info
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to your ProteccPassword security overview.</p>
        </div>
        <div className="security-status">
          <ShieldCheck size={20} />
          <span>Security Overview</span>
        </div>
      </div>
        {/*display the scores from the test data*/}
      <section className="score-card">
        <div>
          <p className="card-label">Overall Security Score</p>
          <h2>{securityStats.score}<span>/100</span></h2>
          <p>Your password security needs some attention.</p>
        </div>
        <div className="score-icon">
          <ShieldCheck size={42} />
        </div>
      </section>
        {/* display statistics with cards */}
      <section className="stats-grid">
        
        {statCards.map((stat) => {  //generate the stats card for each item
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className={`stat-icon ${stat.colour}`}>
                <Icon size={22} />
              </div>
              <div>
                <p>{stat.title}</p>
                <h3>{stat.value}</h3>
              </div>
            </div>
          );
        })}
      </section>

        {/* shows the reccomendations to users */}
      <section className="recommendations">
        <div className="section-heading">
          <div>
            <h2>Security Recommendations</h2>
            <p>Actions you can take to improve your security.</p>
          </div>
        </div>

        {recommendations.map((item) => ( //display each reccomendation and priority
          <div className="recommendation-item" key={item.id}>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
            <span className={`priority ${item.priority.toLowerCase()}`}>
              {item.priority}
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Dashboard;