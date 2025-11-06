import { useState } from "react";

function QuoteGenerator() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  // Local quote collection
  const quotes = [
    {
      content: "I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.",
      author: "Marilyn Monroe",
    },
    {
      content: "Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.",
      author: "Bernard M. Baruch",
    },
    {
      content: "You've gotta dance like there's nobody watching,Love like you'll never be hurt,Sing like there's nobody listening,And live like it's heaven on earth.",
      author: "William W. Purkey",
    },
    {
      content: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.",
      author: "Dr. Seuss",
    },
    {
      content: "You only live once, but if you do it right, once is enough.",
      author: "Mae West",
    },
    {
      content: "If you want to know what a man's like, take a good look at how he treats his inferiors, not his equals.",
      author: "J.K. Rowling, Harry Potter and the Goblet of Fire",
    },
    {
      content: "She wasn’t doing a thing that I could see, except standing there leaning on the balcony railing, holding the universe together.",
      author: "J.D. Salinger",
    },
    {
      content: "We do not need magic to transform our world. We carry all the power we need inside ourselves already.",
      author: "J.K. Rowling",
    },
    {
      content: "A story has no beginning or end: arbitrarily one chooses that moment of experience from which to look back or from which to look ahead.",
      author: "Graham Greene",
    },
    {
      content: "What’s the point of having a voice if you’re gonna be silent in those moments you shouldn’t be?",
      author: "Angie Thomas",
    },
  ];

  // Function to show a random quote on button click
  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];
    setQuote(randomQuote.content);
    setAuthor(randomQuote.author);
  };

  return (
    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
      <h2 className="text-2xl font-semibold text-purple-600 mb-4 text-center">
        💬 Quote of the Day
      </h2>

      <button
        onClick={getRandomQuote}
        className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition w-full"
      >
        {quote ? "Get Another Quote" : "Get New Quote"}
      </button>

      {quote && (
        <div className="mt-5 text-center animate-fadeIn">
          <p className="italic text-gray-700 text-lg mb-2">“{quote}”</p>
          <p className="text-sm font-semibold text-purple-700">— {author}</p>
        </div>
      )}
    </div>
  );
}

export default QuoteGenerator;
