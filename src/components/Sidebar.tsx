import React, { useState } from "react";

type NavItem = { icon: string; label: string; id: string };

const NAV_ITEMS: NavItem[] = [
  { icon: "/grammar.svg", label: "მართლმწერი", id: "grammar" },
  { icon: "/compare.svg", label: "ტექსტის შედარება", id: "compare" },
  { icon: "/mic.svg", label: "ხმა → ტექსტი", id: "mic" },
  { icon: "/wave.svg", label: "ტექსტი → ხმა", id: "wave" },
  { icon: "/pdf.svg", label: "PDF კონვერტაცია", id: "pdf" },
];

export const Sidebar: React.FC = () => {
  const [activeItem, setActiveItem] = useState("compare");
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="logo">
            <img className="logo-img" src="/enagram-logo.png" alt="ENAGRAM" />
            <span className="logo-text">ENAGRAM</span>
          </div>
        </div>
        <nav className="nav">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.id}
              className={`nav-item ${activeItem === item.id ? "active" : ""}`}
              onClick={() => setActiveItem(item.id)}
            >
              <span className="nav-icon" aria-hidden>
                <img src={item.icon} alt="" width={24} height={24} />
              </span>
              <span className="nav-label">{item.label}</span>
            </div>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="profile">
            <img
              src="/user.svg"
              alt="User"
              className="profile-avatar"
              width={32}
              height={32}
            />
            <span className="profile-name">თამარ ონიანი</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
