import React from "react";

const categories = ["All", "Web Design", "UI", "Branding", "Illustration"];

interface SidebarProps {
  selected: string;
  onSelect: (cat: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ selected, onSelect }) => (
  <div className="p-4 border-r border-gray-200">
    <h2 className="font-bold mb-4">Categories</h2>
    <ul>
      {categories.map(cat => (
        <li key={cat}
          className={`cursor-pointer p-2 rounded hover:bg-blue-100 ${selected === cat ? "bg-blue-200 font-bold" : ""}`}
          onClick={() => onSelect(cat)}>
          {cat}
        </li>
      ))}
    </ul>
  </div>
);

export default Sidebar;
