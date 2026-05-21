export default function Card({ children, className = '' }) {
  return (
    <div className={`bg-white border border-neutral-200 rounded-lg p-6 ${className}`}>
      {children}
    </div>
  );
}