/**
 * Five-star rating (R-27). Clickable only when onChange is given.
 * @param {{value: number|null, onChange?: Function}} props
 */
export default function StarRating({ value, onChange }) {
  return (
    <div className="stars" aria-label={`Rating ${value || 0} of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className={`star ${n <= (value || 0) ? 'filled' : ''}`}
          onClick={onChange ? () => onChange(n) : undefined}
          disabled={!onChange}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
