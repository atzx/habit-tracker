import React from 'react';

export const EMOJIS = [
  '💪', '🧘', '📚', '🏃', '💧', '🍎', '🥕', '🎨', '🎸', '💻', 
  '✍️', '🌱', '☀️', '🌙', '🧹', '💰', '📈', '🚀', '❤️', '✅'
];

interface EmojiPickerProps {
  selectedEmoji: string;
  onSelect: (emoji: string) => void;
}

const EmojiPicker: React.FC<EmojiPickerProps> = ({ selectedEmoji, onSelect }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-400 mb-2">Choose an Emoji</label>
      <div className="grid grid-cols-10 gap-2 p-2 bg-gray-900 rounded-lg">
        {EMOJIS.map(emoji => (
          <button
            key={emoji}
            type="button"
            onClick={() => onSelect(emoji)}
            className={`text-2xl p-2 rounded-lg transition-transform duration-150 transform hover:scale-125 ${selectedEmoji === emoji ? 'bg-indigo-600 ring-2 ring-indigo-400' : 'bg-gray-700'}`}
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
};

export default EmojiPicker;