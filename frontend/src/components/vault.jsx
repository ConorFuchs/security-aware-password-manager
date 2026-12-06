import { useState } from "react";
import { Search, Eye, EyeOff, KeyRound, Plus } from "lucide-react";
import { credentials } from "../data/testData";
import "./vault.css";

//password vault funct for showing saved credentials
function Vault() {
  //search input
  const [searchTerm, setSearchTerm] = useState("");
  const [visiblePasswords, setVisiblePasswords] = useState([]);

  //filter credentials based on the website or username
  const filteredCredentials = credentials.filter((account) =>
    account.website.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  //toggle password visibility
  const togglePassword = (id) => {
    setVisiblePasswords((previous) =>
      previous.includes(id)
        ? previous.filter((passwordId) => passwordId !== id)
        : [...previous, id]
    );
  };

  return (
    <div className="vault-page">
      {/* Page heading */}
      <div className="vault-header">
        <div>
          <h1>Password Vault</h1>
          <p>View and manage your saved passwords.</p>
        </div>

        <button className="add-password-button" type="button">
          <Plus size={18} />
          Add Password
        </button>
      </div>

      {/*search b*/}
      <div className="vault-search">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search websites or usernames"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      {/*credntials list*/}
      <section className="vault-container">
        <div className="vault-section-heading">
          <h2>Saved Accounts</h2>
          <span>{filteredCredentials.length} accounts</span>
        </div>

        {filteredCredentials.length > 0 ? (
          filteredCredentials.map((account) => {
            const isVisible = visiblePasswords.includes(account.id);

            return (
              <div className="vault-account" key={account.id}>
                <div className="account-information">
                  <div className="account-icon">
                    <span>{account.icon}</span>
                  </div>

                  <div className="account-details">
                    <h3>{account.website}</h3>
                    <p>{account.username}</p>
                    <span className="account-category">
                      {account.category}
                    </span>
                  </div>
                </div>

                <div className="account-password">
                  <span>
                    {isVisible ? account.password : "••••••••••••"}
                  </span>

                  <button
                    type="button"
                    className="visibility-button"
                    onClick={() => togglePassword(account.id)}
                    aria-label={isVisible ? "Hide password" : "Show password"}
                  >
                    {isVisible ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                <div className="account-risk">
                  <span className={`risk-label ${account.risk.toLowerCase()}`}>
                    {account.risk}
                  </span>
                  <p>{account.issue}</p>
                </div>
              </div>
            );
          })
        ) : (
          <p className="no-accounts">No matching accounts found.</p>
        )}
      </section>
    </div>
  );
}

export default Vault;