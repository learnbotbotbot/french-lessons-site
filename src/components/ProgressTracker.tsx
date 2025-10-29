import { useState, useEffect } from 'preact/hooks';

interface Progress {
  quizzesTaken: number;
  quizScore: number;
  verbsPracticed: number;
  verbScore: number;
  pronunciationPracticed: number;
  memoryGamesCompleted: number;
  memoryGameMoves: number;
  phrasesGenerated: number;
  lastVisit: string;
  streak: number;
}

export default function ProgressTracker() {
  const [progress, setProgress] = useState<Progress>({
    quizzesTaken: 0,
    quizScore: 0,
    verbsPracticed: 0,
    verbScore: 0,
    pronunciationPracticed: 0,
    memoryGamesCompleted: 0,
    memoryGameMoves: 0,
    phrasesGenerated: 0,
    lastVisit: new Date().toISOString(),
    streak: 0
  });

  const [showResetModal, setShowResetModal] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('frenchProgress');
      if (saved) {
        const data = JSON.parse(saved);
        const today = new Date().toDateString();
        const lastVisit = new Date(data.lastVisit || new Date()).toDateString();

        // Calculate streak
        let streak = data.streak || 0;
        if (lastVisit !== today) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          if (lastVisit === yesterday.toDateString()) {
            streak += 1;
          } else if (lastVisit !== today) {
            streak = 1;
          }
          data.streak = streak;
          data.lastVisit = new Date().toISOString();
          localStorage.setItem('frenchProgress', JSON.stringify(data));
        }

        setProgress({ ...progress, ...data });
      }
    }
  }, []);

  const resetProgress = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('frenchProgress');
      setProgress({
        quizzesTaken: 0,
        quizScore: 0,
        verbsPracticed: 0,
        verbScore: 0,
        pronunciationPracticed: 0,
        memoryGamesCompleted: 0,
        memoryGameMoves: 0,
        phrasesGenerated: 0,
        lastVisit: new Date().toISOString(),
        streak: 0
      });
      setShowResetModal(false);
    }
  };

  const getTotalActivities = () => {
    return progress.quizzesTaken +
           progress.verbsPracticed +
           progress.pronunciationPracticed +
           progress.memoryGamesCompleted +
           Math.floor(progress.phrasesGenerated / 5);
  };

  const getLevel = () => {
    const total = getTotalActivities();
    if (total < 5) return { level: 'Débutant', next: 'Élémentaire', progress: total * 20 };
    if (total < 15) return { level: 'Élémentaire', next: 'Intermédiaire', progress: ((total - 5) / 10) * 100 };
    if (total < 30) return { level: 'Intermédiaire', next: 'Avancé', progress: ((total - 15) / 15) * 100 };
    return { level: 'Avancé', next: 'Maître', progress: Math.min(((total - 30) / 20) * 100, 100) };
  };

  const level = getLevel();

  const stats = [
    {
      title: 'Quizzes Completed',
      value: progress.quizzesTaken,
      icon: '📝',
      color: 'from-blue-400 to-blue-600',
      detail: progress.quizzesTaken > 0 ? `Last score: ${progress.quizScore}/10` : 'Start your first quiz!'
    },
    {
      title: 'Verbs Practiced',
      value: progress.verbsPracticed,
      icon: '✍️',
      color: 'from-purple-400 to-purple-600',
      detail: progress.verbsPracticed > 0 ? `Last score: ${progress.verbScore}/6 correct` : 'Practice verb conjugations!'
    },
    {
      title: 'Pronunciation Cards',
      value: progress.pronunciationPracticed,
      icon: '🗣️',
      color: 'from-pink-400 to-pink-600',
      detail: 'Cards flipped and reviewed'
    },
    {
      title: 'Memory Games',
      value: progress.memoryGamesCompleted,
      icon: '🎮',
      color: 'from-green-400 to-green-600',
      detail: progress.memoryGamesCompleted > 0 ? `Best: ${progress.memoryGameMoves} moves` : 'Try the memory game!'
    },
    {
      title: 'Phrases Explored',
      value: progress.phrasesGenerated,
      icon: '💬',
      color: 'from-yellow-400 to-yellow-600',
      detail: 'Random phrases generated'
    },
    {
      title: 'Day Streak',
      value: progress.streak,
      icon: '🔥',
      color: 'from-orange-400 to-red-600',
      detail: progress.streak > 1 ? 'Keep it going!' : 'Come back tomorrow!'
    }
  ];

  const achievements = [
    { title: 'First Steps', condition: getTotalActivities() >= 1, icon: '👶', description: 'Complete your first activity' },
    { title: 'Getting Started', condition: getTotalActivities() >= 5, icon: '🌱', description: 'Complete 5 activities' },
    { title: 'Quiz Master', condition: progress.quizzesTaken >= 5, icon: '🎓', description: 'Complete 5 quizzes' },
    { title: 'Grammar Guru', condition: progress.verbsPracticed >= 10, icon: '📚', description: 'Practice 10 verbs' },
    { title: 'Pronunciation Pro', condition: progress.pronunciationPracticed >= 20, icon: '🎤', description: 'Review 20 pronunciation cards' },
    { title: 'Memory Champion', condition: progress.memoryGamesCompleted >= 3, icon: '🏆', description: 'Complete 3 memory games' },
    { title: 'Phrase Collector', condition: progress.phrasesGenerated >= 25, icon: '💎', description: 'Generate 25 phrases' },
    { title: 'Streak Keeper', condition: progress.streak >= 7, icon: '⚡', description: 'Maintain a 7-day streak' },
    { title: 'Dedicated Learner', condition: getTotalActivities() >= 30, icon: '⭐', description: 'Complete 30 activities' }
  ];

  return (
    <div class="max-w-6xl mx-auto p-6">
      <h2 class="text-3xl font-bold text-center mb-8 text-indigo-600">Your Learning Progress</h2>

      {/* Level Card */}
      <div class="mb-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
        <div class="flex items-center justify-between mb-4">
          <div>
            <p class="text-sm opacity-80 mb-1">Current Level</p>
            <h3 class="text-4xl font-bold">{level.level}</h3>
          </div>
          <div class="text-right">
            <p class="text-sm opacity-80 mb-1">Next Level</p>
            <p class="text-2xl font-semibold">{level.next}</p>
          </div>
        </div>
        <div class="w-full bg-white/20 rounded-full h-4">
          <div
            class="bg-white h-4 rounded-full transition-all duration-500"
            style={{ width: `${level.progress}%` }}
          ></div>
        </div>
        <p class="text-sm mt-2 text-center opacity-80">
          {Math.round(level.progress)}% to next level
        </p>
      </div>

      {/* Stats Grid */}
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} class="bg-white rounded-xl shadow-lg overflow-hidden">
            <div class={`bg-gradient-to-r ${stat.color} p-4`}>
              <div class="flex items-center justify-between">
                <span class="text-4xl">{stat.icon}</span>
                <span class="text-4xl font-bold text-white">{stat.value}</span>
              </div>
            </div>
            <div class="p-4">
              <h4 class="font-semibold text-gray-800 mb-1">{stat.title}</h4>
              <p class="text-sm text-gray-600">{stat.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div class="mb-8">
        <h3 class="text-2xl font-bold mb-4 text-gray-800">Achievements</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              class={`p-4 rounded-lg border-2 transition-all ${
                achievement.condition
                  ? 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-400'
                  : 'bg-gray-50 border-gray-200 opacity-50'
              }`}
            >
              <div class="flex items-start gap-3">
                <span class="text-3xl">{achievement.icon}</span>
                <div>
                  <h4 class="font-semibold text-gray-800">{achievement.title}</h4>
                  <p class="text-sm text-gray-600">{achievement.description}</p>
                  {achievement.condition && (
                    <span class="inline-block mt-2 px-2 py-1 bg-green-500 text-white text-xs font-semibold rounded">
                      Unlocked!
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <div class="text-center">
        <button
          onClick={() => setShowResetModal(true)}
          class="px-6 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors"
        >
          Reset All Progress
        </button>
      </div>

      {/* Reset Modal */}
      {showResetModal && (
        <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div class="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 class="text-xl font-bold mb-4 text-gray-800">Reset Progress?</h3>
            <p class="text-gray-600 mb-6">
              Are you sure you want to reset all your progress? This action cannot be undone.
            </p>
            <div class="flex gap-4">
              <button
                onClick={() => setShowResetModal(false)}
                class="flex-1 px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={resetProgress}
                class="flex-1 px-4 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
