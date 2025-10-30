
import Image from "next/image";
import React from "react";
import { Design } from "../data/designs";

interface CardProps {
  design: Design;
}

const Card: React.FC<CardProps> = ({ design }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-105 transition-transform">
      <div className="relative w-full h-48">
        <Image
          src={design.image}
          alt={design.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <h2 className="font-bold text-lg">{design.title}</h2>
        <p className="text-gray-500 text-sm">by {design.author}</p>
        <p className="text-gray-600 mt-2">{design.likes} likes</p>
      </div>
    </div>
  );
};

export default Card;
