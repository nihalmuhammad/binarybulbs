export interface BitProps {
  index: number;
  isOn: boolean;
  value: number;
  onToggle: (index: number) => void;
}

export interface BinaryState {
  decimalValue: number;
  bits: boolean[]; // Array of 8 booleans
}