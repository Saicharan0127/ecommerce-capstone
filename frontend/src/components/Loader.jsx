export default function Loader({ message = "Loading..." }) {
  return (
    <div className="loader-box" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}
