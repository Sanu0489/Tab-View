import { useState } from "react";

const tabsData = [
  {
    id: 1,
    label: "HTML",
    content: "HTML is used to structure web pages.",
  },
  {
    id: 2,
    label: "CSS",
    content: "CSS is used to style web pages.",
  },
  {
    id: 3,
    label: "JavaScript",
    content: "JavaScript is used to add interactivity.JS is synchrnous and single threaded.",
  },
  {
    id: 4,
    label: "React",
    content: "React is a Open Source, JavaScript library for building UI.",
  },
  {
    id: 5,
    label: "SQL",
    content: "SQL stands for Structured Query Language used for accessing and manipulating RDBMS",
  }
];

function Tabs() {
  const [activeTab, setActiveTab] = useState(tabsData[0].id);

  const selectedTab = tabsData.find((tab) => tab.id === activeTab);

  return (
    <div style={styles.container}>
      <div style={styles.tabHeader}>
        {tabsData.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              ...styles.tabButton,
              ...(activeTab === tab.id ? styles.activeTab : {}),
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div style={styles.contentBox}>
        <h2>{selectedTab.label}</h2>
        <p>{selectedTab.content}</p>
      </div>
    </div>
  );
}

export default Tabs;

const styles = {
  container: {
    width: "500px",
    margin: "40px auto",
    fontFamily: "Arial",
  },
  tabHeader: {
    display: "flex",
    gap: "10px",
    borderBottom: "1px solid #ccc",
  },
  tabButton: {
    padding: "10px 20px",
    border: "none",
    background: "#eee",
    cursor: "pointer",
    borderRadius: "6px 6px 0 0",
    fontSize: "16px",
  },
  activeTab: {
    background: "#1976d2",
    color: "#fff",
    fontWeight: "bold",
  },
  contentBox: {
    padding: "20px",
    border: "1px solid #ddd",
    borderTop: "none",
    minHeight: "120px",
  },
};