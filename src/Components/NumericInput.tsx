import { useEffect, useState } from 'react';
import type { KeyboardEvent } from 'react';

interface NumericInputProps {
  value: number;
  onCommit: (nextValue: number) => void;
  min?: number;
  max?: number;
  placeholder?: string;
  className?: string;
}

export function NumericInput({
  value,
  onCommit,
  min = 0,
  max,
  placeholder,
  className,
}: NumericInputProps) {
  const [text, setText] = useState(String(value));

  useEffect(() => {
    setText(String(value));
  }, [value]);

  const commit = () => {
    const parsed = text.trim() === '' ? min : Number(text);
    let next = Number.isNaN(parsed) ? min : parsed;
    next = Math.max(min, next);
    if (max !== undefined) next = Math.min(max, next);
    onCommit(next);
    setText(String(next));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      commit();
      e.currentTarget.blur();
    }
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      value={text}
      placeholder={placeholder}
      onChange={(e) => setText(e.target.value.replace(/\D/g, ''))}
      onBlur={commit}
      onKeyDown={handleKeyDown}
      className={className}
    />
  );
}