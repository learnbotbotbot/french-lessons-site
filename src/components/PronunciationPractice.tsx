import { useState } from 'preact/hooks';

interface PhraseCard {
  french: string;
  english: string;
  pronunciation: string;
  category: string;
  tips?: string;
}

const phrases: PhraseCard[] = [
  {
    french: "Bonjour",
    english: "Hello / Good morning",
    pronunciation: "bon-ZHOOR",
    category: "Greetings",
    tips: "The 'j' sounds like the 's' in 'measure'"
  },
  {
    french: "Merci beaucoup",
    english: "Thank you very much",
    pronunciation: "mare-SEE boh-KOO",
    category: "Courtesy",
    tips: "The 'r' is pronounced from the back of the throat"
  },
  {
    french: "Comment allez-vous?",
    english: "How are you? (formal)",
    pronunciation: "koh-mahn tah-lay-VOO",
    category: "Greetings",
    tips: "The 'vous' rhymes with 'moo'"
  },
  {
    french: "Je m'appelle...",
    english: "My name is...",
    pronunciation: "zhuh mah-PELL",
    category: "Introduction",
    tips: "The 'je' sounds like the 's' in 'measure'"
  },
  {
    french: "Excusez-moi",
    english: "Excuse me",
    pronunciation: "ex-kew-zay-MWAH",
    category: "Courtesy",
    tips: "The 'moi' sounds like 'mwah'"
  },
  {
    french: "Où sont les toilettes?",
    english: "Where is the bathroom?",
    pronunciation: "oo sohn lay twah-LET",
    category: "Common Phrases",
    tips: "The 'où' sounds like 'oo' in 'food'"
  },
  {
    french: "Je ne comprends pas",
    english: "I don't understand",
    pronunciation: "zhuh nuh kom-PRAHN pah",
    category: "Common Phrases",
    tips: "The 'ne' is often dropped in spoken French"
  },
  {
    french: "Parlez-vous anglais?",
    english: "Do you speak English?",
    pronunciation: "par-lay-voo ahn-GLAY",
    category: "Common Phrases"
  },
  {
    french: "Combien ça coûte?",
    english: "How much does it cost?",
    pronunciation: "kom-bee-AN sah KOOT",
    category: "Shopping",
    tips: "The 'ç' sounds like 's'"
  },
  {
    french: "Bonne nuit",
    english: "Good night",
    pronunciation: "bun NWEE",
    category: "Greetings",
    tips: "The 'ui' combination sounds like 'wee'"
  },
  {
    french: "S'il vous plaît",
    english: "Please (formal)",
    pronunciation: "see voo PLAY",
    category: "Courtesy",
    tips: "Often shortened to 's'il vous plaît'"
  },
  {
    french: "Au revoir",
    english: "Goodbye",
    pronunciation: "oh ruh-VWAHR",
    category: "Greetings",
    tips: "The 'r' is guttural, from the throat"
  }
];

export default function PronunciationPractice() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(phrases.map(p => p.category)))];
  const filteredPhrases = filter === 'All'
    ? phrases
    : phrases.filter(p => p.category === filter);

  const currentPhrase = filteredPhrases[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((currentIndex + 1) % filteredPhrases.length);
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setCurrentIndex((currentIndex - 1 + filteredPhrases.length) % filteredPhrases.length);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);

    // Save progress
    if (typeof window !== 'undefined' && !isFlipped) {
      const progress = JSON.parse(localStorage.getItem('frenchProgress') || '{}');
      progress.pronunciationPracticed = (progress.pronunciationPracticed || 0) + 1;
      localStorage.setItem('frenchProgress', JSON.stringify(progress));
    }
  };

  const handleCategoryChange = (category: string) => {
    setFilter(category);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  if (!currentPhrase) {
    return <div class="text-center p-6">No phrases available</div>;
  }

  return (
    <div class="max-w-2xl mx-auto p-6">
      <h2 class="text-3xl font-bold text-center mb-6 text-indigo-600">Pronunciation Practice</h2>

      <div class="mb-6">
        <label class="block text-sm font-semibold text-gray-700 mb-2">Filter by Category</label>
        <div class="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              class={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === category
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div class="relative mb-6" style={{ perspective: '1000px' }}>
        <div
          class={`relative w-full h-96 transition-transform duration-500 cursor-pointer`}
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
          }}
          onClick={handleFlip}
        >
          {/* Front of card */}
          <div
            class="absolute w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-2xl p-8 flex flex-col items-center justify-center"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden'
            }}
          >
            <div class="text-center">
              <span class="inline-block px-4 py-1 bg-white/20 rounded-full text-white text-sm font-medium mb-4">
                {currentPhrase.category}
              </span>
              <h3 class="text-5xl font-bold text-white mb-6">{currentPhrase.french}</h3>
              <p class="text-white/80 text-lg">Click to reveal</p>
            </div>
          </div>

          {/* Back of card */}
          <div
            class="absolute w-full h-full bg-white rounded-2xl shadow-2xl p-8 flex flex-col justify-center"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)'
            }}
          >
            <div class="space-y-4">
              <div>
                <p class="text-sm font-semibold text-gray-500 mb-1">English</p>
                <p class="text-2xl font-semibold text-gray-800">{currentPhrase.english}</p>
              </div>

              <div class="border-t border-gray-200 pt-4">
                <p class="text-sm font-semibold text-gray-500 mb-1">Pronunciation</p>
                <p class="text-3xl font-mono text-indigo-600">{currentPhrase.pronunciation}</p>
              </div>

              {currentPhrase.tips && (
                <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                  <p class="text-sm font-semibold text-gray-700 mb-1">💡 Tip</p>
                  <p class="text-sm text-gray-600">{currentPhrase.tips}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between mb-4">
        <button
          onClick={handlePrevious}
          class="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
        >
          ← Previous
        </button>

        <span class="text-sm font-semibold text-gray-600">
          {currentIndex + 1} / {filteredPhrases.length}
        </span>

        <button
          onClick={handleNext}
          class="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Next →
        </button>
      </div>

      <div class="text-center text-sm text-gray-500">
        <p>Tap the card to flip it and see the pronunciation</p>
      </div>
    </div>
  );
}
