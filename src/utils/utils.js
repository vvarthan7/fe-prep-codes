import quotes from "../lib/quotes";

const quotesData = quotes.reduce((acc, quote) => {
  const existing = acc.find((item) => item.author === quote.author);
  if (existing) {
    existing.posts.push(quote.quote);
  } else {
    acc.push({
      author: quote.author,
      posts: [quote.quote],
    });
  }
  return acc;
}, []);

export default quotesData;
