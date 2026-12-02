type AssessmentOptionCardProps = {
  id: string;
  name: string;
  label: string;
  checked: boolean;
  multiple: boolean;
  onChange: () => void;
};

export function AssessmentOptionCard({ id, name, label, checked, multiple, onChange }: AssessmentOptionCardProps) {
  return (
    <div>
      <input id={id} className="peer sr-only" type={multiple ? "checkbox" : "radio"} name={name} checked={checked} onChange={onChange} />
      <label htmlFor={id} className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-2 text-base leading-6 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-purple ${checked ? "border-purple bg-pink-strong" : "border-plum/20 bg-cream hover:bg-pink"}`}>
        <span>{label}</span>
        <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center border border-purple text-xs text-cream ${multiple ? "rounded" : "rounded-full"} ${checked ? "bg-purple" : "bg-transparent"}`}>{checked ? "✓" : ""}</span>
      </label>
    </div>
  );
}
