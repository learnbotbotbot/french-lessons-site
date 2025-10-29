import { useState } from 'preact/hooks';

interface Question {
  question: string;
  options: string[];
  correct: number;
  explanation?: string;
}

const quizQuestions: Question[] = [
  {
    question: "What does 'Bonjour' mean?",
    options: ["Goodbye", "Hello", "Thank you", "Please"],
    correct: 1,
    explanation: "Bonjour is used to greet someone during the day"
  },
  {
    question: "How do you say 'Thank you' in French?",
    options: ["S'il vous plaît", "Merci", "Pardon", "Salut"],
    correct: 1,
    explanation: "Merci means 'thank you'"
  },
  {
    question: "What is the French word for 'cat'?",
    options: ["Chien", "Chat", "Oiseau", "Poisson"],
    correct: 1,
    explanation: "Un chat is a cat, un chien is a dog"
  },
  {
    question: "How do you say 'I love you' in French?",
    options: ["Je t'aime", "Tu m'aimes", "Il t'aime", "Je vous aime"],
    correct: 0,
    explanation: "Je t'aime is the informal way to say 'I love you'"
  },
  {
    question: "What does 'Bonne nuit' mean?",
    options: ["Good morning", "Good afternoon", "Good night", "Good evening"],
    correct: 2,
    explanation: "Bonne nuit is used when going to bed"
  },
  {
    question: "How do you say 'water' in French?",
    options: ["Lait", "Vin", "Eau", "Café"],
    correct: 2,
    explanation: "L'eau means water"
  },
  {
    question: "What is 'one' in French?",
    options: ["Deux", "Un", "Trois", "Zéro"],
    correct: 1,
    explanation: "Un (masculine) or une (feminine) means 'one'"
  },
  {
    question: "How do you say 'Please' in French (formal)?",
    options: ["Merci", "S'il vous plaît", "Pardon", "Excusez-moi"],
    correct: 1,
    explanation: "S'il vous plaît is the polite/formal way to say please"
  },
  {
    question: "What does 'Je suis' mean?",
    options: ["You are", "I am", "He is", "They are"],
    correct: 1,
    explanation: "Je suis means 'I am'"
  },
  {
    question: "How do you say 'red' in French?",
    options: ["Bleu", "Vert", "Rouge", "Jaune"],
    correct: 2,
    explanation: "Rouge means red"
  }
];

export default function FrenchQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(new Array(quizQuestions.length).fill(false));

  const handleAnswer = (selectedIndex: number) => {
    if (answeredQuestions[currentQuestion]) return; // Prevent re-answering

    setSelectedAnswer(selectedIndex);
    setShowExplanation(true);

    const newAnsweredQuestions = [...answeredQuestions];
    newAnsweredQuestions[currentQuestion] = true;
    setAnsweredQuestions(newAnsweredQuestions);

    if (selectedIndex === quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }

    // Save progress to localStorage
    if (typeof window !== 'undefined') {
      const progress = JSON.parse(localStorage.getItem('frenchProgress') || '{}');
      progress.quizzesTaken = (progress.quizzesTaken || 0) + 1;
      progress.quizScore = score + (selectedIndex === quizQuestions[currentQuestion].correct ? 1 : 0);
      localStorage.setItem('frenchProgress', JSON.stringify(progress));
    }
  };

  const nextQuestion = () => {
    setSelectedAnswer(null);
    setShowExplanation(false);

    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setAnsweredQuestions(new Array(quizQuestions.length).fill(false));
  };

  const getScoreMessage = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage === 100) return "Parfait! You're a French master!";
    if (percentage >= 80) return "Très bien! Excellent work!";
    if (percentage >= 60) return "Bon travail! Good job!";
    if (percentage >= 40) return "Pas mal! Not bad!";
    return "Continue à pratiquer! Keep practicing!";
  };

  if (showResult) {
    return (
      <div class="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
        <h2 class="text-3xl font-bold text-center mb-6 text-indigo-600">Quiz Complete!</h2>
        <div class="text-center mb-8">
          <div class="text-6xl font-bold text-indigo-600 mb-4">
            {score}/{quizQuestions.length}
          </div>
          <p class="text-2xl text-gray-700 mb-2">{getScoreMessage()}</p>
          <div class="w-full bg-gray-200 rounded-full h-4 mt-4">
            <div
              class="bg-indigo-600 h-4 rounded-full transition-all duration-500"
              style={{ width: `${(score / quizQuestions.length) * 100}%` }}
            ></div>
          </div>
        </div>
        <button
          onClick={restartQuiz}
          class="w-full py-3 px-6 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    <div class="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div class="mb-6">
        <div class="flex justify-between items-center mb-4">
          <span class="text-sm font-semibold text-gray-600">
            Question {currentQuestion + 1} of {quizQuestions.length}
          </span>
          <span class="text-sm font-semibold text-indigo-600">
            Score: {score}
          </span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2">
          <div
            class="bg-indigo-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <h3 class="text-2xl font-bold mb-6 text-gray-800">{question.question}</h3>

      <div class="space-y-3 mb-6">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrect = index === question.correct;
          const showCorrectAnswer = showExplanation && isCorrect;
          const showWrongAnswer = showExplanation && isSelected && !isCorrect;

          return (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={answeredQuestions[currentQuestion]}
              class={`w-full p-4 text-left rounded-lg font-medium transition-all ${
                showCorrectAnswer
                  ? 'bg-green-500 text-white'
                  : showWrongAnswer
                  ? 'bg-red-500 text-white'
                  : isSelected
                  ? 'bg-indigo-100 border-2 border-indigo-600'
                  : 'bg-gray-100 hover:bg-gray-200 border-2 border-transparent'
              } ${answeredQuestions[currentQuestion] ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {showExplanation && question.explanation && (
        <div class="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
          <p class="text-sm text-gray-700">
            <span class="font-semibold">💡 </span>
            {question.explanation}
          </p>
        </div>
      )}

      {showExplanation && (
        <button
          onClick={nextQuestion}
          class="w-full py-3 px-6 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
        >
          {currentQuestion + 1 < quizQuestions.length ? 'Next Question' : 'See Results'}
        </button>
      )}
    </div>
  );
}
