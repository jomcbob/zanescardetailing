// Mock data until reviews come from the backend.
const reviews = [
  { id: 1, name: "Bob", rating: 5, comment: "Fantastic job, well done.", ownerApproved: true },
  { id: 2, name: "Maria", rating: 5, comment: "My car looks brand new inside.", ownerApproved: true },
  { id: 3, name: "Tyler", rating: 4, comment: "Quick, friendly, and easy to book.", ownerApproved: true },
  { id: 4, name: "Priya", rating: 5, comment: "Got out stains I thought were permanent.", ownerApproved: true },
  { id: 5, name: "Sam", rating: 1, comment: "Trash job.", ownerApproved: false },
  { id: 6, name: "Dana", rating: 5, comment: "Great value. I'll be back.", ownerApproved: true },
]

// Only reviews the owner has approved are shown on the site.
export const getApprovedReviews = () =>
  reviews.filter((review) => review.ownerApproved)
