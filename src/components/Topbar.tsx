import React from "react";

export const Topbar: React.FC = () => {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <select className="select">
          <option>ქართული</option>
        </select>
        <label className="checkbox">
          <input type="checkbox" />
          <span>ფორმატის შენარჩუნება</span>
        </label>
      </div>
      <div className="topbar-right">
        <button className="add-btn">
          <img src="/add.svg" alt="" width={16} height={16} />
          ახლის გახსნა
        </button>
      </div>
    </header>
  );
};

export default Topbar;
