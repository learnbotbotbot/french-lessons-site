import { useState } from 'preact/hooks';

interface AccentCharacter {
  char: string;
  name: string;
  usage: string;
}

const accentCharacters: AccentCharacter[] = [
  { char: 'à', name: 'a grave', usage: 'à (at, to)' },
  { char: 'â', name: 'a circumflex', usage: 'pâte (paste)' },
  { char: 'é', name: 'e acute', usage: 'café (coffee)' },
  { char: 'è', name: 'e grave', usage: 'père (father)' },
  { char: 'ê', name: 'e circumflex', usage: 'être (to be)' },
  { char: 'ë', name: 'e diaeresis', usage: 'Noël (Christmas)' },
  { char: 'ï', name: 'i diaeresis', usage: 'naïve' },
  { char: 'î', name: 'i circumflex', usage: 'île (island)' },
  { char: 'ô', name: 'o circumflex', usage: 'hôtel (hotel)' },
  { char: 'ù', name: 'u grave', usage: 'où (where)' },
  { char: 'û', name: 'u circumflex', usage: 'sûr (sure)' },
  { char: 'ü', name: 'u diaeresis', usage: 'aigüe' },
  { char: 'ç', name: 'c cedilla', usage: 'français (French)' },
  { char: 'œ', name: 'o-e ligature', usage: 'cœur (heart)' },
  { char: 'æ', name: 'a-e ligature', usage: 'ex æquo' },
  { char: 'À', name: 'A grave', usage: 'À bientôt' },
  { char: 'É', name: 'E acute', usage: 'État (State)' },
  { char: 'È', name: 'E grave', usage: 'Très' },
  { char: 'Ç', name: 'C cedilla', usage: 'Ça va' }
];

export default function AccentKeyboard() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);
  const [showUsage, setShowUsage] = useState(true);

  const insertCharacter = (char: string) => {
    setText(text + char);
  };

  const copyToClipboard = async () => {
    if (text && typeof navigator !== 'undefined') {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy text:', err);
      }
    }
  };

  const clearText = () => {
    setText('');
  };

  const deleteLastChar = () => {
    setText(text.slice(0, -1));
  };

  const commonWords = [
    'français', 'Français', 'été', 'être', 'où', 'à', 'ça', 'déjà',
    'très', 'voilà', 'façon', 'hôtel', 'château', 'bientôt', 'après'
  ];

  return (
    <div class="max-w-4xl mx-auto p-6">
      <h2 class="text-3xl font-bold text-center mb-6 text-indigo-600">French Accent Keyboard</h2>

      {/* Text Area */}
      <div class="mb-6">
        <div class="relative">
          <textarea
            value={text}
            onInput={(e) => setText((e.target as HTMLTextAreaElement).value)}
            placeholder="Type or click accent buttons to compose French text..."
            class="w-full h-40 p-4 text-lg border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:outline-none resize-none"
          />
          {text && (
            <button
              onClick={deleteLastChar}
              class="absolute bottom-4 right-4 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              title="Delete last character"
            >
              ← Delete
            </button>
          )}
        </div>
        <div class="flex gap-2 mt-2">
          <button
            onClick={copyToClipboard}
            disabled={!text}
            class={`flex-1 py-3 px-6 font-semibold rounded-lg transition-colors ${
              copied
                ? 'bg-green-500 text-white'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed'
            }`}
          >
            {copied ? '✓ Copied!' : 'Copy to Clipboard'}
          </button>
          <button
            onClick={clearText}
            disabled={!text}
            class="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Toggle Usage */}
      <div class="mb-4 flex items-center justify-between">
        <h3 class="text-xl font-bold text-gray-800">Accent Characters</h3>
        <button
          onClick={() => setShowUsage(!showUsage)}
          class="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
        >
          {showUsage ? 'Hide Examples' : 'Show Examples'}
        </button>
      </div>

      {/* Accent Buttons */}
      <div class="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-3 mb-8">
        {accentCharacters.map((accent) => (
          <button
            key={accent.char}
            onClick={() => insertCharacter(accent.char)}
            class="relative group bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-3xl font-bold rounded-lg p-4 hover:scale-105 transform transition-all shadow-lg hover:shadow-xl"
            title={accent.name}
          >
            {accent.char}
            {showUsage && (
              <div class="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 hidden group-hover:block bg-gray-800 text-white text-xs rounded py-2 px-3 whitespace-nowrap z-10">
                <div class="font-semibold mb-1">{accent.name}</div>
                <div class="opacity-80">{accent.usage}</div>
                <div class="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Common Words */}
      <div class="mb-8">
        <h3 class="text-xl font-bold mb-4 text-gray-800">Quick Insert: Common Words</h3>
        <div class="flex flex-wrap gap-2">
          {commonWords.map((word) => (
            <button
              key={word}
              onClick={() => setText(text + (text ? ' ' : '') + word)}
              class="px-4 py-2 bg-purple-100 text-purple-700 font-medium rounded-lg hover:bg-purple-200 transition-colors"
            >
              {word}
            </button>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div class="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
        <h4 class="font-bold text-gray-800 mb-3">💡 Keyboard Shortcuts (for your reference):</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-700">
          <div><span class="font-mono bg-white px-2 py-1 rounded">Alt + 0224</span> = à</div>
          <div><span class="font-mono bg-white px-2 py-1 rounded">Alt + 0233</span> = é</div>
          <div><span class="font-mono bg-white px-2 py-1 rounded">Alt + 0232</span> = è</div>
          <div><span class="font-mono bg-white px-2 py-1 rounded">Alt + 0234</span> = ê</div>
          <div><span class="font-mono bg-white px-2 py-1 rounded">Alt + 0231</span> = ç</div>
          <div><span class="font-mono bg-white px-2 py-1 rounded">Alt + 0244</span> = ô</div>
        </div>
        <p class="text-xs text-gray-600 mt-3">
          On Mac: Option + ` then letter for grave (à, è), Option + e then letter for acute (é)
        </p>
      </div>
    </div>
  );
}
