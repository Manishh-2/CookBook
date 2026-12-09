export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-[#c7c4d8] bg-white ${className}`}
    >
      {children}
    </div>
  );
}
