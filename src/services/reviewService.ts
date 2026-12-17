
import type { Review, ReviewSubmission } from "@/types/review";

// Submit a new review.
// Currently this is a frontend demo implementation.
// Supabase database integration will replace this later.

export async function submitReview(
  reviewData: ReviewSubmission
): Promise<Review> {
  const review: Review = {
    id: crypto.randomUUID(),
    name: reviewData.name.trim(),
    rating: reviewData.rating,
    saree: reviewData.saree.trim(),
    experience: reviewData.experience.trim(),
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  // TODO: Save review to Supabase.
  console.log("Review ready for backend:", review);

  return review;
}
