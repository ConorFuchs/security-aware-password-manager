//adding in this test data temporarily, mainly for prototype
export const credentials = [
  {
    id: 1,
    website: "Google",
    username: "first@example.com",
    password: "Password123!",
    category: "Email",
    risk: "High",
    issue: "Weak password",
    icon: "G",
  },
  {
    id: 2,
    website: "Instagram",
    username: "test1_insta",
    password: "insta2026!",
    category: "Social Media",
    risk: "Critical",
    issue: "Compromised password",
    icon: "I",
  },
  {
    id: 3,
    website: "Netflix",
    username: "first@example.com",
    password: "Password123!",
    category: "Entertainment",
    risk: "High",
    issue: "Password reused",
    icon: "N",
  },
  {
    id: 4,
    website: "Amazon",
    username: "first@example.com",
    password: "A9#mK2!vP8@x",
    category: "Shopping",
    risk: "Low",
    issue: "No issues detected",
    icon: "A",
  },
];

export const securityStats = {
  total: 4,
  weak: 1,
  reused: 1,
  compromised: 1,
  score: 44,
};

export const recommendations = [
  {
    id: 1,
    title: "Change compromised password",
    description: "Your Instagram password has been flagged in a breach check.",
    priority: "Critical",
  },
  {
    id: 2,
    title: "Strengthen your Google password",
    description: "Your Google password does not meet the current strength criteria.",
    priority: "High",
  },
  {
    id: 3,
    title: "Change reused password",
    description: "Your Netflix password is shared with another account.",
    priority: "Medium",
  },
];