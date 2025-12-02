export interface InputProps {
  type?: "text" | "password" | "number";
  value?: string;
  placeholder?: string;
  clearable?: boolean;
  onChange?: (value: string) => void;
}
