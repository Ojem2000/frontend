import React from "react";

const demo = [
  { id: 1, title: "Clothes for kids", description: "Gently used, assorted sizes", status: "available" },
  { id: 2, title: "Canned food pack", description: "20 items sealed", status: "available" },
  { id: 3, title: "Books (school)", description: "Primary school books", status: "claimed" },
];

export default function Donations(){
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {demo.map(d => (
        <article key={d.id} className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold text-lg">{d.title}</h3>
          <p className="text-sm text-gray-600 mt-1">{d.description}</p>
          <div className="mt-3">
            <span className={`px-2 py-1 text-xs rounded ${d.status === 'available' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
              {d.status}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
