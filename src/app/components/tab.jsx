"use client";
import { useState } from "react";
import quotesData from "../../utils/utils.js";
import Link from "next/link";

const TabComponent = () => {
  const [active, setActive] = useState(quotesData[0]);
  return (
    <div className="p-4 bg-gray-400">
      <div className="flex gap-2.5 p-2">
        {quotesData.map((quote) => (
          <button
            key={quote.author}
            className={`border p-2 rounded-lg cursor-pointer hover:bg-gray-300 ${
              active.author === quote.author ? "bg-blue-500 text-white" : ""
            }`}
            onClick={() => {
              setActive(quote);
            }}
          >
            <p>{quote.author}</p>
          </button>
        ))}
      </div>
      <ul className="mt-4 p-4 border rounded-lg bg-gray-100">
        {active.posts.map((post, index) => (
          <li key={index} className="mt-4 list-disc list-inside">
            <span className="font-bold">{post}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4">
        <Link href="/" className="text-blue-300 underline">
          Home
        </Link>
      </div>
    </div>
  );
};
export default TabComponent;
