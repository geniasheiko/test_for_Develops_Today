import { useState } from 'react';
import styles from './Input.module.css';
import eyeOnIcon from '../../assets/input/eye-off-outline.svg';
import eyeOffIcon from '../../assets/input/eye-outline.svg';

type InputType = 'password' | 'text' | 'number';

type Props = {
  type?: InputType;
  disabled?: boolean;
  name: string;
  placeholder?: string;
  label?: string;
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
  clearable?: boolean;
};

export const Input = ({
  type = 'text',
  disabled = false,
  name,
  placeholder,
  label,
  value = '',
  onChange,
  clearable = false,
}: Props) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  const handleClear = () => {
    onChange?.('');
  };

  const inputType =
    type === 'password' && showPassword
      ? 'text'
      : type === 'password'
        ? 'password'
        : 'text';

  const isBothIcons = type === 'password' && clearable && value;

  const eyeIcon = showPassword ? eyeOffIcon : eyeOnIcon;

  return (
    <div className={styles.container}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.inputWrapper}>
        <input
          type={inputType}
          name={name}
          disabled={disabled}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          className={styles.input}
        />
        {clearable && value && (
          <button
            type="button"
            onClick={handleClear}
            className={styles.clearButton}
          >
            ✕
          </button>
        )}
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className={`${styles.iconButton} ${styles.eyeButton}`}
          >
            <img src={eyeIcon} alt="toggle password" />
          </button>
        )}
      </div>
    </div>
  );
};
