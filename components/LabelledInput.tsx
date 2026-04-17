"use client";

interface LabelledInputType {
  label: string;
  placeholder: string;
  type?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function LabelledInput({
  label,
  placeholder,
  type = "text",
  onChange,
}: LabelledInputType) {
  return (
    <div className="mb-4">
      <label className="block text-sm text-gray-300 mb-1">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full px-3 py-2 rounded-md bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
      />
    </div>
  );
}