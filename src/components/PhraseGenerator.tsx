import { useState, useEffect } from 'preact/hooks';

interface Phrase {
  french: string;
  english: string;
  pronunciation: string;
  category: string;
  context?: string;
}

const phrases: Phrase[] = [
  {
    french: "C'est la vie",
    english: "That's life",
    pronunciation: "say lah vee",
    category: "Idioms",
    context: "Used when accepting something unfortunate or inevitable"
  },
  {
    french: "Joie de vivre",
    english: "Joy of living",
    pronunciation: "zhwah duh VEE-vruh",
    category: "Expressions",
    context: "A cheerful enjoyment of life and exuberant energy"
  },
  {
    french: "Bon appétit",
    english: "Enjoy your meal",
    pronunciation: "bon nah-pay-TEE",
    category: "Dining",
    context: "Said before eating a meal"
  },
  {
    french: "Ça va?",
    english: "How's it going?",
    pronunciation: "sah vah",
    category: "Casual",
    context: "Informal way to ask how someone is doing"
  },
  {
    french: "Coup de foudre",
    english: "Love at first sight",
    pronunciation: "koo duh FOO-druh",
    category: "Romance",
    context: "Literally means 'lightning strike'"
  },
  {
    french: "Bon courage",
    english: "Good luck / Hang in there",
    pronunciation: "bon koo-RAZH",
    category: "Encouragement",
    context: "Used to encourage someone facing a challenge"
  },
  {
    french: "Quel dommage",
    english: "What a pity",
    pronunciation: "kel doh-MAZH",
    category: "Expressions",
    context: "Expressing disappointment or regret"
  },
  {
    french: "Chacun ses goûts",
    english: "To each their own",
    pronunciation: "shah-kuhn say goo",
    category: "Idioms",
    context: "Everyone has different tastes/preferences"
  },
  {
    french: "Petit à petit",
    english: "Little by little",
    pronunciation: "puh-TEE ah puh-TEE",
    category: "Proverbs",
    context: "Things happen gradually, step by step"
  },
  {
    french: "Tant pis",
    english: "Too bad / Oh well",
    pronunciation: "tahn pee",
    category: "Expressions",
    context: "Expressing resignation or dismissal"
  },
  {
    french: "N'importe quoi",
    english: "Whatever / Nonsense",
    pronunciation: "nim-port kwah",
    category: "Casual",
    context: "Used to dismiss something as ridiculous"
  },
  {
    french: "Comme ci, comme ça",
    english: "So-so",
    pronunciation: "kum see kum sah",
    category: "Expressions",
    context: "When things are neither good nor bad"
  },
  {
    french: "À tout à l'heure",
    english: "See you later (today)",
    pronunciation: "ah too tah leur",
    category: "Farewells",
    context: "When you'll see someone again soon"
  },
  {
    french: "Métro, boulot, dodo",
    english: "Commute, work, sleep",
    pronunciation: "may-tro boo-lo doh-doh",
    category: "Idioms",
    context: "Describes the monotony of daily routine"
  },
  {
    french: "Comme il faut",
    english: "As it should be / Proper",
    pronunciation: "kum eel foh",
    category: "Expressions",
    context: "Done in the right way"
  },
  {
    french: "Tu me manques",
    english: "I miss you",
    pronunciation: "too muh mahnk",
    category: "Romance",
    context: "Literally means 'you are missing to me'"
  },
  {
    french: "Bien sûr",
    english: "Of course",
    pronunciation: "bee-an soor",
    category: "Common",
    context: "Used to agree or confirm something obvious"
  },
  {
    french: "De rien",
    english: "You're welcome",
    pronunciation: "duh ree-an",
    category: "Courtesy",
    context: "Literally means 'of nothing'"
  },
  {
    french: "Avoir le cafard",
    english: "To feel down / depressed",
    pronunciation: "ah-vwahr luh kah-far",
    category: "Idioms",
    context: "Literally means 'to have the cockroach'"
  },
  {
    french: "Ça marche",
    english: "That works / OK",
    pronunciation: "sah marsh",
    category: "Casual",
    context: "Agreeing to a plan or suggestion"
  }
];

export default function PhraseGenerator() {
  const [currentPhrase, setCurrentPhrase] = useState<Phrase | null>(null);
  const [history, setHistory] = useState<Phrase[]>([]);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [isAnimating, setIsAnimating] = useState(false);

  const categories = ['All', ...Array.from(new Set(phrases.map(p => p.category)))];

  const generateRandomPhrase = () => {
    setIsAnimating(true);

    const availablePhrases = filterCategory === 'All'
      ? phrases
      : phrases.filter(p => p.category === filterCategory);

    // Avoid showing the same phrase twice in a row
    let newPhrase: Phrase;
    do {
      newPhrase = availablePhrases[Math.floor(Math.random() * availablePhrases.length)];
    } while (currentPhrase && newPhrase.french === currentPhrase.french && availablePhrases.length > 1);

    setTimeout(() => {
      setCurrentPhrase(newPhrase);
      setHistory([newPhrase, ...history.slice(0, 4)]);
      setIsAnimating(false);

      // Save progress
      if (typeof window !== 'undefined') {
        const progress = JSON.parse(localStorage.getItem('frenchProgress') || '{}');
        progress.phrasesGenerated = (progress.phrasesGenerated || 0) + 1;
        localStorage.setItem('frenchProgress', JSON.stringify(progress));
      }
    }, 300);
  };

  useEffect(() => {
    generateRandomPhrase();
  }, []);

  const getDailyPhrase = () => {
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
    return phrases[dayOfYear % phrases.length];
  };

  const showDailyPhrase = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentPhrase(getDailyPhrase());
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div class="max-w-3xl mx-auto p-6">
      <h2 class="text-3xl font-bold text-center mb-6 text-indigo-600">French Phrase Generator</h2>

      <div class="mb-6 flex flex-wrap gap-2 justify-center">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setFilterCategory(category)}
            class={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filterCategory === category
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div class={`mb-8 transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
        {currentPhrase && (
          <div class="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl shadow-2xl p-8 text-white">
            <div class="text-center mb-6">
              <span class="inline-block px-4 py-1 bg-white/20 rounded-full text-sm font-medium mb-4">
                {currentPhrase.category}
              </span>
              <h3 class="text-5xl font-bold mb-4">{currentPhrase.french}</h3>
              <p class="text-2xl mb-4 opacity-90">{currentPhrase.english}</p>
              <p class="text-xl font-mono opacity-80">[{currentPhrase.pronunciation}]</p>
            </div>

            {currentPhrase.context && (
              <div class="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p class="text-sm leading-relaxed">
                  <span class="font-semibold">💡 Context: </span>
                  {currentPhrase.context}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <div class="flex gap-4 mb-8">
        <button
          onClick={generateRandomPhrase}
          disabled={isAnimating}
          class="flex-1 py-4 px-6 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Generate Random Phrase
        </button>
        <button
          onClick={showDailyPhrase}
          disabled={isAnimating}
          class="flex-1 py-4 px-6 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Today's Phrase
        </button>
      </div>

      {history.length > 0 && (
        <div>
          <h3 class="text-xl font-bold mb-4 text-gray-800">Recent Phrases</h3>
          <div class="space-y-3">
            {history.map((phrase, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAnimating(true);
                  setTimeout(() => {
                    setCurrentPhrase(phrase);
                    setIsAnimating(false);
                  }, 300);
                }}
                class="w-full p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow text-left border-2 border-transparent hover:border-indigo-200"
              >
                <div class="flex justify-between items-start">
                  <div>
                    <p class="font-semibold text-gray-800">{phrase.french}</p>
                    <p class="text-sm text-gray-600">{phrase.english}</p>
                  </div>
                  <span class="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                    {phrase.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
