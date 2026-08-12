import React, { useState } from 'react';

interface OnScreenKeyboardProps {
  onKeyPress: (char: string) => void;
  onBackspace: () => void;
  onEnter?: () => void;
  onSpace?: () => void;
}

export const OnScreenKeyboard: React.FC<OnScreenKeyboardProps> = ({
  onKeyPress,
  onBackspace,
  onEnter,
  onSpace,
}) => {
  const [caps, setCaps] = useState<boolean>(false);

  const row1 = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
  const row2 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
  const row3 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'];
  const row4 = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];

  const handleKeyClick = (char: string) => {
    onKeyPress(caps ? char.toUpperCase() : char);
  };

  return (
    <div className="bg-surface-container-low p-2 md:p-gutter rounded industrial-border flex flex-col gap-1 md:gap-unit select-none">
      {/* Row 1 */}
      <div className="flex justify-center gap-1 md:gap-unit">
        {row1.map(key => (
          <button
            key={key}
            type="button"
            onClick={() => handleKeyClick(key)}
            className="key-btn flex-1 max-w-[48px] h-10 md:h-12 bg-white rounded font-body-lg text-body-lg text-on-surface industrial-border flex items-center justify-center font-bold active:bg-surface-container-high"
          >
            {key}
          </button>
        ))}
        <button
          type="button"
          onClick={onBackspace}
          className="key-btn px-2 md:w-20 h-10 md:h-12 bg-surface-variant rounded font-body-lg text-body-lg text-on-surface industrial-border flex items-center justify-center active:bg-surface-container-high"
        >
          <span className="material-symbols-outlined">backspace</span>
        </button>
      </div>

      {/* Row 2 */}
      <div className="flex justify-center gap-1 md:gap-unit">
        <button
          type="button"
          className="key-btn w-12 md:w-16 h-10 md:h-12 bg-surface-variant rounded font-label-md text-label-md text-on-surface industrial-border flex items-center justify-center uppercase"
        >
          Tab
        </button>
        {row2.map(key => (
          <button
            key={key}
            type="button"
            onClick={() => handleKeyClick(key)}
            className="key-btn flex-1 max-w-[48px] h-10 md:h-12 bg-white rounded font-body-lg text-body-lg text-on-surface industrial-border flex items-center justify-center font-bold active:bg-surface-container-high"
          >
            {caps ? key.toUpperCase() : key}
          </button>
        ))}
      </div>

      {/* Row 3 */}
      <div className="flex justify-center gap-1 md:gap-unit">
        <button
          type="button"
          onClick={() => setCaps(!caps)}
          className={`key-btn w-14 md:w-20 h-10 md:h-12 rounded font-label-md text-label-md industrial-border flex items-center justify-center uppercase ${
            caps ? 'bg-primary text-on-primary' : 'bg-surface-variant text-on-surface'
          }`}
        >
          Caps
        </button>
        {row3.map(key => (
          <button
            key={key}
            type="button"
            onClick={() => handleKeyClick(key)}
            className="key-btn flex-1 max-w-[48px] h-10 md:h-12 bg-white rounded font-body-lg text-body-lg text-on-surface industrial-border flex items-center justify-center font-bold active:bg-surface-container-high"
          >
            {caps ? key.toUpperCase() : key}
          </button>
        ))}
        {onEnter && (
          <button
            type="button"
            onClick={onEnter}
            className="key-btn w-16 md:w-24 h-10 md:h-12 bg-primary text-on-primary rounded font-label-md text-label-md industrial-border border-primary-fixed-variant flex items-center justify-center uppercase font-bold"
          >
            Enter
          </button>
        )}
      </div>

      {/* Row 4 */}
      <div className="flex justify-center gap-1 md:gap-unit">
        <button
          type="button"
          onClick={() => setCaps(!caps)}
          className="key-btn w-16 md:w-24 h-10 md:h-12 bg-surface-variant rounded font-label-md text-label-md text-on-surface industrial-border flex items-center justify-center uppercase"
        >
          <span className="material-symbols-outlined">shift</span>
        </button>
        {row4.map(key => (
          <button
            key={key}
            type="button"
            onClick={() => handleKeyClick(key)}
            className="key-btn flex-1 max-w-[48px] h-10 md:h-12 bg-white rounded font-body-lg text-body-lg text-on-surface industrial-border flex items-center justify-center font-bold active:bg-surface-container-high"
          >
            {caps ? key.toUpperCase() : key}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setCaps(!caps)}
          className="key-btn w-16 md:w-24 h-10 md:h-12 bg-surface-variant rounded font-label-md text-label-md text-on-surface industrial-border flex items-center justify-center uppercase"
        >
          <span className="material-symbols-outlined">shift</span>
        </button>
      </div>

      {/* Row 5 */}
      <div className="flex justify-center gap-1 md:gap-unit">
        <button
          type="button"
          onClick={() => (onSpace ? onSpace() : handleKeyClick(' '))}
          className="key-btn flex-1 max-w-xl h-10 md:h-12 bg-white rounded font-body-lg text-body-lg text-on-surface industrial-border flex items-center justify-center uppercase font-semibold"
        >
          Space
        </button>
      </div>
    </div>
  );
};
