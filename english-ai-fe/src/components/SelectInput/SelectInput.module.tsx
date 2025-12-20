
import styles from "./SelectInput.module.css";

interface Option {
  value: string;
  label: string;
}

interface SelectInputProps {
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: Option[];
  icon?: React.ReactNode;
}

const SelectInput: React.FC<SelectInputProps> = ({ name, value, onChange, options, icon }) => {
  return (
    <div className={styles.inputGroup}>
      {icon && <span className={styles.inputIcon}>{icon}</span>}
      <select name={name} value={value} onChange={onChange} className={styles.select}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectInput;
