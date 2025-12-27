'use client";';

import { useState } from "react";
import quotesData from "../../utils/utils.js";

const AccordionComponent = () => {
  const [active, setActive] = useState(quotesData[0]);
  return (
    <>
      <div className="p-4 bg-gray-400 flex flex-col gap-2.5 items-start justify-start">
        {quotesData.map((quote) => (
          <div key={quote.author} className="w-full">
            <button
              className="border p-2 rounded-lg cursor-pointer hover:bg-gray-300 w-full text-left"
              onClick={() => {
                setActive(quote);
              }}
            >
              {quote.author}
            </button>
            <div>
              {active.author === quote.author && (
                <ul className="mt-4 p-4 border rounded-lg bg-gray-100">
                  {quote.posts.map((post, index) => (
                    <li key={index} className="mt-4 list-disc list-inside">
                      <span className="font-bold">{post}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
export default AccordionComponent;
