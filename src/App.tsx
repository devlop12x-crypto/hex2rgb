import { useState } from 'react';
import './App.css';

const HEX_REGEX = /^#[0-9A-Fa-f]{6}$/;
const DEFAULT_HEX = '#9921ff';

interface Rgb {
  r: number;
  g: number;
  b: number;
}

function hexToRgb(hex: string): Rgb {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}

function rgbToString({ r, g, b }: Rgb): string {
  return `rgb(${r}, ${g}, ${b})`;
}

function App() {
  const [inputValue, setInputValue] = useState(DEFAULT_HEX);
  const [displayText, setDisplayText] = useState(rgbToString(hexToRgb(DEFAULT_HEX)));
  const [bgColor, setBgColor] = useState(DEFAULT_HEX);
  const [isError, setIsError] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    // Дожидаемся ввода всех семи символов (включая #),
    // прежде чем принимать решение об ошибке или смене фона
    if (value.length !== 7) {
      return;
    }

    if (HEX_REGEX.test(value)) {
      setDisplayText(rgbToString(hexToRgb(value)));
      setBgColor(value);
      setIsError(false);
    } else {
      setDisplayText('Ошибка!');
      setIsError(true);
    }
  };

  return (
    <div className="page" style={{ backgroundColor: bgColor }}>
      <label className="container">
        <input
          type="text"
          className="input-field"
          value={inputValue}
          onChange={handleChange}
          placeholder="Введите код цвета..."
          maxLength={7}
        />
        <span className={`result${isError ? ' error' : ''}`}>{displayText}</span>
      </label>
    </div>
  );
}

export default App;
