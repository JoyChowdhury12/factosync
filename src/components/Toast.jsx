export default function Toast({ text }) {
  return <div className="toast-slot" role="status" aria-live="polite">{text && <div className="toast">{text}</div>}</div>;
}
