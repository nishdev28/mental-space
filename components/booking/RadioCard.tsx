type RadioCardProps = {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  label: string;
  hint?: string;
};

export function RadioCard({ name, value, checked, onChange, label, hint }: RadioCardProps) {
  const inputId = `${name}-${value}`.replace(/[^a-zA-Z0-9_-]/g, "-");

  return (
    <div>
      <input
        id={inputId}
        className="peer sr-only"
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
      />
      <label
        htmlFor={inputId}
        className={`flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 rounded-xl border px-4 py-3 text-base text-purple transition-colors ${
          checked
            ? "border-2 border-purple bg-pink-strong"
            : "border border-plum/20 bg-pink hover:bg-pink-hover"
        } peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-purple`}
      >
        <span className="min-w-0 text-left">
          <span className="block text-base leading-6">{label}</span>
          {hint && <span className="mt-0.5 block text-sm leading-5 text-plum/70">{hint}</span>}
        </span>
        {checked && (
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple text-cream" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12 4 4L19 6" />
            </svg>
          </span>
        )}
      </label>
    </div>
  );
}
