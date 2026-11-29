export default function StateMessage({ variant, message, onRetry }) {
  return (
    <div className={`state-message state-${variant}`} role={variant === 'error' ? 'alert' : 'status'}>
      <p>{message}</p>
      {variant === 'error' && onRetry ? (
        <button type="button" className="retry-button" onClick={onRetry}>
          Coba lagi
        </button>
      ) : null}
    </div>
  )
}
