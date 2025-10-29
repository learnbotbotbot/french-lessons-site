import { useState, useEffect } from 'preact/hooks';

interface Card {
  id: number;
  content: string;
  type: 'french' | 'english';
  pairId: number;
  isFlipped: boolean;
  isMatched: boolean;
}

interface WordPair {
  french: string;
  english: string;
}

const wordPairs: WordPair[] = [
  { french: "Chat", english: "Cat" },
  { french: "Chien", english: "Dog" },
  { french: "Maison", english: "House" },
  { french: "Livre", english: "Book" },
  { french: "Eau", english: "Water" },
  { french: "Pain", english: "Bread" },
  { french: "Soleil", english: "Sun" },
  { french: "Lune", english: "Moon" },
  { french: "Fleur", english: "Flower" },
  { french: "Arbre", english: "Tree" }
];

export default function MemoryGame() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [isGameComplete, setIsGameComplete] = useState(false);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');

  const initializeGame = (level: 'easy' | 'medium' | 'hard') => {
    const pairCount = level === 'easy' ? 6 : level === 'medium' ? 8 : 10;
    const selectedPairs = wordPairs.slice(0, pairCount);

    const gameCards: Card[] = [];
    selectedPairs.forEach((pair, index) => {
      gameCards.push({
        id: index * 2,
        content: pair.french,
        type: 'french',
        pairId: index,
        isFlipped: false,
        isMatched: false
      });
      gameCards.push({
        id: index * 2 + 1,
        content: pair.english,
        type: 'english',
        pairId: index,
        isFlipped: false,
        isMatched: false
      });
    });

    // Shuffle cards
    const shuffled = gameCards.sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlippedCards([]);
    setMoves(0);
    setMatches(0);
    setIsGameComplete(false);
  };

  useEffect(() => {
    initializeGame(difficulty);
  }, [difficulty]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [first, second] = flippedCards;
      const firstCard = cards.find(c => c.id === first);
      const secondCard = cards.find(c => c.id === second);

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        // Match found
        setTimeout(() => {
          setCards(cards.map(card =>
            card.id === first || card.id === second
              ? { ...card, isMatched: true }
              : card
          ));
          setMatches(matches + 1);
          setFlippedCards([]);

          // Check if game is complete
          if (matches + 1 === cards.length / 2) {
            setIsGameComplete(true);
            // Save progress
            if (typeof window !== 'undefined') {
              const progress = JSON.parse(localStorage.getItem('frenchProgress') || '{}');
              progress.memoryGamesCompleted = (progress.memoryGamesCompleted || 0) + 1;
              progress.memoryGameMoves = moves + 1;
              localStorage.setItem('frenchProgress', JSON.stringify(progress));
            }
          }
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setCards(cards.map(card =>
            card.id === first || card.id === second
              ? { ...card, isFlipped: false }
              : card
          ));
          setFlippedCards([]);
        }, 1000);
      }
      setMoves(moves + 1);
    }
  }, [flippedCards]);

  const handleCardClick = (cardId: number) => {
    const card = cards.find(c => c.id === cardId);
    if (!card || card.isFlipped || card.isMatched || flippedCards.length >= 2) {
      return;
    }

    setCards(cards.map(c =>
      c.id === cardId ? { ...c, isFlipped: true } : c
    ));
    setFlippedCards([...flippedCards, cardId]);
  };

  const handleReset = () => {
    initializeGame(difficulty);
  };

  const gridCols = difficulty === 'easy' ? 'grid-cols-4' : difficulty === 'medium' ? 'grid-cols-4' : 'grid-cols-5';

  return (
    <div class="max-w-4xl mx-auto p-6">
      <h2 class="text-3xl font-bold text-center mb-6 text-indigo-600">Memory Matching Game</h2>

      <div class="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div class="flex gap-2">
          {(['easy', 'medium', 'hard'] as const).map(level => (
            <button
              key={level}
              onClick={() => setDifficulty(level)}
              class={`px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
                difficulty === level
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        <div class="flex gap-6 text-center">
          <div>
            <p class="text-sm text-gray-600">Moves</p>
            <p class="text-2xl font-bold text-indigo-600">{moves}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Matches</p>
            <p class="text-2xl font-bold text-green-600">{matches}/{cards.length / 2}</p>
          </div>
        </div>
      </div>

      {isGameComplete && (
        <div class="mb-6 p-6 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg shadow-lg text-white text-center">
          <h3 class="text-3xl font-bold mb-2">Félicitations! 🎉</h3>
          <p class="text-xl mb-4">You completed the game in {moves} moves!</p>
          <button
            onClick={handleReset}
            class="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Play Again
          </button>
        </div>
      )}

      <div class={`grid ${gridCols} gap-4 mb-6`}>
        {cards.map(card => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            disabled={card.isMatched}
            class={`aspect-square p-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 ${
              card.isFlipped || card.isMatched
                ? card.type === 'french'
                  ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'
                  : 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white'
                : 'bg-gradient-to-br from-gray-300 to-gray-400 text-transparent'
            } ${
              card.isMatched ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-lg'
            }`}
          >
            {(card.isFlipped || card.isMatched) ? card.content : '?'}
          </button>
        ))}
      </div>

      <div class="text-center">
        <button
          onClick={handleReset}
          class="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Reset Game
        </button>
      </div>

      <div class="mt-6 p-4 bg-blue-50 rounded-lg">
        <p class="text-sm text-gray-700">
          <span class="font-semibold">💡 How to play:</span> Click on cards to flip them. Match French words with their English translations.
          Try to complete the game in as few moves as possible!
        </p>
      </div>
    </div>
  );
}
