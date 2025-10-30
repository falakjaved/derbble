"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import SearchBar from "../components/SearchBar";
import Card from "../components/Card";
import { designs } from "../data/designs";

const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = designs.filter(d =>
    (selectedCategory === "All" || d.category === selectedCategory) &&
    d.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar selected={selectedCategory} onSelect={setSelectedCategory} />
        <div className="flex-1 p-6">
          <SearchBar value={search} onChange={setSearch} />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map(design => (
              <Card key={design.id} design={design} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
