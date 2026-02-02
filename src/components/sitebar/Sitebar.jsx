import { useState } from "react";
import "./Sitebar.css";
import EduwaveLogo from "../../assets/Eduwave.png";

const Sidebar = ({ data = [] }) => {
  const [closed, setClosed] = useState(false);

  return (
    <aside className={`sidebar ${closed ? "closed" : ""}`}>
      <div
        className="sidebar-header"
        onClick={() => setClosed(!closed)}
        aria-expanded={!closed}
      >
        <img src={EduwaveLogo} alt="EduWave Logo" className="logo" />
        {!closed && <span className="title">EduWave</span>}
      </div>
      <nav className="menu">
        {data.map((item) =>
          item.section ? (
            !closed && (
              <div key={item.section} className="section-title">
                {item.section}
              </div>
            )
          ) : (
            <div key={item.title} className="menu-item">
              {item.icon && <img src={item.icon} alt={item.title} className="icon" />}
              {!closed && <span className="menu-text">{item.title}</span>}
            </div>
          )
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
