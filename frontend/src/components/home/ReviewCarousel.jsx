const MAX_STARS = 5

export default function ReviewCarousel({ reviews }) {
  // The track holds two identical lists and the CSS animation slides it by
  // exactly half its width, so it loops with no visible jump. The copy is
  // hidden from screen readers so each review is only read once.
  return (
    <section id="reviews" className="section reviews-section">
      <div className="container section-heading">
        <p className="eyebrow">Reviews</p>
        <h2>What our customers say</h2>
      </div>
      <div className="carousel">
        <div className="carousel-track">
          <ReviewList reviews={reviews} />
          <ReviewList reviews={reviews} isDuplicate />
        </div>
      </div>
    </section>
  )
}

function ReviewList({ reviews, isDuplicate = false }) {
  return (
    <ul className="review-list" aria-hidden={isDuplicate || undefined}>
      {reviews.map((review) => (
        <li key={review.id} className="card review-card">
          <StarRating rating={review.rating} />
          <blockquote className="review-comment">“{review.comment}”</blockquote>
          <p className="review-name">{review.name}</p>
        </li>
      ))}
    </ul>
  )
}

function StarRating({ rating }) {
  return (
    <p className="review-stars" role="img" aria-label={`${rating} out of ${MAX_STARS} stars`}>
      {"★".repeat(rating)}
      <span className="review-stars-empty">{"★".repeat(MAX_STARS - rating)}</span>
    </p>
  )
}
