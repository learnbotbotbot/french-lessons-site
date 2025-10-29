import { useState } from 'preact/hooks';

interface Conjugation {
  je: string;
  tu: string;
  il: string;
  nous: string;
  vous: string;
  ils: string;
}

interface Verb {
  infinitive: string;
  translation: string;
  present: Conjugation;
  passe: Conjugation;
  futur: Conjugation;
}

const verbs: Verb[] = [
  {
    infinitive: "être",
    translation: "to be",
    present: { je: "suis", tu: "es", il: "est", nous: "sommes", vous: "êtes", ils: "sont" },
    passe: { je: "étais", tu: "étais", il: "était", nous: "étions", vous: "étiez", ils: "étaient" },
    futur: { je: "serai", tu: "seras", il: "sera", nous: "serons", vous: "serez", ils: "seront" }
  },
  {
    infinitive: "avoir",
    translation: "to have",
    present: { je: "ai", tu: "as", il: "a", nous: "avons", vous: "avez", ils: "ont" },
    passe: { je: "avais", tu: "avais", il: "avait", nous: "avions", vous: "aviez", ils: "avaient" },
    futur: { je: "aurai", tu: "auras", il: "aura", nous: "aurons", vous: "aurez", ils: "auront" }
  },
  {
    infinitive: "aller",
    translation: "to go",
    present: { je: "vais", tu: "vas", il: "va", nous: "allons", vous: "allez", ils: "vont" },
    passe: { je: "allais", tu: "allais", il: "allait", nous: "allions", vous: "alliez", ils: "allaient" },
    futur: { je: "irai", tu: "iras", il: "ira", nous: "irons", vous: "irez", ils: "iront" }
  },
  {
    infinitive: "faire",
    translation: "to do/make",
    present: { je: "fais", tu: "fais", il: "fait", nous: "faisons", vous: "faites", ils: "font" },
    passe: { je: "faisais", tu: "faisais", il: "faisait", nous: "faisions", vous: "faisiez", ils: "faisaient" },
    futur: { je: "ferai", tu: "feras", il: "fera", nous: "ferons", vous: "ferez", ils: "feront" }
  },
  {
    infinitive: "parler",
    translation: "to speak",
    present: { je: "parle", tu: "parles", il: "parle", nous: "parlons", vous: "parlez", ils: "parlent" },
    passe: { je: "parlais", tu: "parlais", il: "parlait", nous: "parlions", vous: "parliez", ils: "parlaient" },
    futur: { je: "parlerai", tu: "parleras", il: "parlera", nous: "parlerons", vous: "parlerez", ils: "parleront" }
  },
  {
    infinitive: "manger",
    translation: "to eat",
    present: { je: "mange", tu: "manges", il: "mange", nous: "mangeons", vous: "mangez", ils: "mangent" },
    passe: { je: "mangeais", tu: "mangeais", il: "mangeait", nous: "mangions", vous: "mangiez", ils: "mangeaient" },
    futur: { je: "mangerai", tu: "mangeras", il: "mangera", nous: "mangerons", vous: "mangerez", ils: "mangeront" }
  }
];

export default function VerbConjugator() {
  const [selectedVerb, setSelectedVerb] = useState(verbs[0]);
  const [selectedTense, setSelectedTense] = useState<'present' | 'passe' | 'futur'>('present');
  const [practiceMode, setPracticeMode] = useState(false);
  const [userAnswers, setUserAnswers] = useState<{ [key: string]: string }>({});
  const [showResults, setShowResults] = useState(false);

  const conjugation = selectedVerb[selectedTense];
  const pronouns = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];
  const pronounKeys = ['je', 'tu', 'il', 'nous', 'vous', 'ils'] as const;

  const handleVerbChange = (infinitive: string) => {
    const verb = verbs.find(v => v.infinitive === infinitive);
    if (verb) {
      setSelectedVerb(verb);
      resetPractice();
    }
  };

  const resetPractice = () => {
    setUserAnswers({});
    setShowResults(false);
  };

  const handleAnswerChange = (pronoun: string, value: string) => {
    setUserAnswers({ ...userAnswers, [pronoun]: value });
  };

  const checkAnswers = () => {
    setShowResults(true);
    const correctCount = pronounKeys.filter(key =>
      userAnswers[key]?.toLowerCase().trim() === conjugation[key].toLowerCase()
    ).length;

    // Save progress
    if (typeof window !== 'undefined') {
      const progress = JSON.parse(localStorage.getItem('frenchProgress') || '{}');
      progress.verbsPracticed = (progress.verbsPracticed || 0) + 1;
      progress.verbScore = correctCount;
      localStorage.setItem('frenchProgress', JSON.stringify(progress));
    }
  };

  const getTenseLabel = (tense: string) => {
    switch (tense) {
      case 'present': return 'Présent (Present)';
      case 'passe': return 'Imparfait (Imperfect)';
      case 'futur': return 'Futur Simple (Future)';
      default: return tense;
    }
  };

  return (
    <div class="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 class="text-3xl font-bold text-center mb-6 text-indigo-600">French Verb Conjugator</h2>

      <div class="mb-6 space-y-4">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Select Verb</label>
          <select
            value={selectedVerb.infinitive}
            onChange={(e) => handleVerbChange((e.target as HTMLSelectElement).value)}
            class="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:outline-none"
          >
            {verbs.map(verb => (
              <option key={verb.infinitive} value={verb.infinitive}>
                {verb.infinitive} ({verb.translation})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Select Tense</label>
          <div class="grid grid-cols-3 gap-2">
            {(['present', 'passe', 'futur'] as const).map(tense => (
              <button
                key={tense}
                onClick={() => {
                  setSelectedTense(tense);
                  resetPractice();
                }}
                class={`p-3 rounded-lg font-medium transition-colors ${
                  selectedTense === tense
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {getTenseLabel(tense).split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div class="flex items-center justify-between">
          <span class="text-sm font-semibold text-gray-700">Practice Mode</span>
          <button
            onClick={() => {
              setPracticeMode(!practiceMode);
              resetPractice();
            }}
            class={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              practiceMode ? 'bg-indigo-600' : 'bg-gray-300'
            }`}
          >
            <span
              class={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                practiceMode ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      <div class="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6">
        <h3 class="text-xl font-bold text-center mb-4 text-gray-800">
          {getTenseLabel(selectedTense)}
        </h3>

        <div class="space-y-3">
          {pronounKeys.map((key, index) => {
            const isCorrect = showResults && userAnswers[key]?.toLowerCase().trim() === conjugation[key].toLowerCase();
            const isWrong = showResults && userAnswers[key] && !isCorrect;

            return (
              <div key={key} class="flex items-center gap-4">
                <span class="w-24 font-semibold text-gray-700">{pronouns[index]}</span>
                {practiceMode ? (
                  <div class="flex-1">
                    <input
                      type="text"
                      value={userAnswers[key] || ''}
                      onChange={(e) => handleAnswerChange(key, (e.target as HTMLInputElement).value)}
                      disabled={showResults}
                      placeholder={`Type conjugation...`}
                      class={`w-full p-2 border-2 rounded-lg focus:outline-none ${
                        isCorrect
                          ? 'border-green-500 bg-green-50'
                          : isWrong
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-300 focus:border-indigo-600'
                      }`}
                    />
                    {showResults && (
                      <div class="mt-1 text-sm">
                        {isCorrect ? (
                          <span class="text-green-600 font-semibold">✓ Correct!</span>
                        ) : (
                          <span class="text-red-600">
                            ✗ Correct answer: <span class="font-semibold">{conjugation[key]}</span>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div class="flex-1 p-2 bg-white rounded-lg border-2 border-indigo-200">
                    <span class="font-mono text-lg text-indigo-600">{conjugation[key]}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {practiceMode && (
          <div class="mt-6">
            {!showResults ? (
              <button
                onClick={checkAnswers}
                disabled={Object.keys(userAnswers).length !== 6}
                class="w-full py-3 px-6 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Check Answers
              </button>
            ) : (
              <button
                onClick={resetPractice}
                class="w-full py-3 px-6 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
              >
                Try Again
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
