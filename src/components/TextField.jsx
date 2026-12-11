
export default function TextField({
    label,
    type,
    name,
    value,
    onChange,
    error,
    placeholder,
  }) {
    return (
      <div className="mb-4">
        <label className="block mb-2 font-medium">
          {label}
        </label>
  
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none transition focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
  
        {error && (
          <p className="text-red-500 text-sm mt-2">
            {error}
          </p>
        )}
      </div>
    );
  }
  