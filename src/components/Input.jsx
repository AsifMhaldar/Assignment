export default function Input({ label, type, placeholder }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-primary font-medium">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="border rounded-md px-3 py-2 outline-none focus:border-primary"
      />
    </div>
  )
}
