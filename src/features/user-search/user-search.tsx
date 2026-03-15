import { useEffect, useState } from "react";
import { Input } from "../../shared/ui/input";
import { useDebounce } from "../../shared/lib/debounce.ts";

interface UserSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export const UserSearch = ({ value, onChange }: UserSearchProps) => {
  const [localValue, setLocalValue] = useState(value);
  const [prevValue, setPrevValue] = useState(value);

  if (value !== prevValue) {
    setPrevValue(value);
    if (value === "") {
      setLocalValue("");
    }
  }

  const debouncedValue = useDebounce(localValue, 300);

  useEffect(() => {
    if (debouncedValue !== value) {
      onChange(debouncedValue);
    }
  }, [debouncedValue, onChange, value]);

  return (
    <div className="w-full max-w-md">
      <Input
        placeholder="Поиск по имени, email или должности..."
        className={"rounded-full"}
        onChange={(e) => setLocalValue(e.target.value)}
      />
    </div>
  );
};
