import React from "react";

export default function Hero(){
  return (
    <section className="rounded-lg bg-white p-6 shadow-sm">
      <div className="flex items-center gap-6">
        <div className="w-24 h-24 flex items-center justify-center bg-slate-50 rounded">
          <img src="/src/assets/react.svg" alt="react" className="w-16 h-16" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Charojem — Give & Receive</h2>
          <p className="text-gray-600 mt-2">
            A minimal starter for donations, pickup locations and quick matching.
          </p>
          <div className="mt-4">
            <a className="inline-block px-4 py-2 bg-teal-500 text-white rounded shadow" href="#donations">See Nearby</a>
          </div>
        </div>
      </div>
    </section>
  );
}
