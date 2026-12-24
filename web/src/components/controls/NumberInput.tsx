import { NumberField } from "@base-ui/react/number-field";
import { Minus, Plus } from "../nucleo-icons";
export interface NumberInputProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  id?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  "aria-label"?: string;
  /** Step for the buttons and arrow keys; 1 by default. */
  step?: number;
  /** Decimal places shown and accepted; 0 (whole numbers) by default. */
  fractionDigits?: number;
}
export function NumberInput({
  value,
  onValueChange,
  "aria-label": label,
  step = 1,
  fractionDigits = 0,
  ...props
}: NumberInputProps) {
  return (
    <NumberField.Root
      {...props}
      value={Number.isFinite(value) ? value : null}
      onValueChange={(next) => onValueChange(next ?? Number.NaN)}
      step={Number.isFinite(step) && step > 0 ? step : 1}
      smallStep={Number.isFinite(step) && step > 0 ? step : 1}
      format={{ useGrouping: false, maximumFractionDigits: Number.isFinite(fractionDigits) ? Math.min(20, Math.max(0, Math.trunc(fractionDigits))) : 0 }}
      className="number-field"
    >
      <NumberField.Group className="control-field number-group">
        <NumberField.Input className="number-input" aria-label={label} />
        <NumberField.Decrement
          className="number-step"
          aria-label={label ? `Decrease ${label}` : "Decrease value"}
        >
          <Minus size={12} />
        </NumberField.Decrement>
        <NumberField.Increment
          className="number-step"
          aria-label={label ? `Increase ${label}` : "Increase value"}
        >
          <Plus size={12} />
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  );
}
