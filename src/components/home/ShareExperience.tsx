
"use client";

import { useState } from "react";
import type { ReviewSubmission } from "@/types/review";
import { submitReview } from "@/services/reviewService";

export default function ShareExperience() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [name, setName] = useState("");
  const [saree, setSaree] = useState("");
  const [experience, setExperience] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (rating === 0) {
      setSubmitError("Please select a rating.");
      return;
    }

    const reviewData: ReviewSubmission = {
      name: name.trim(),
      rating,
      saree: saree.trim(),
      experience: experience.trim(),
    };

    try {
      setIsSubmitting(true);
      setSubmitError("");

      await submitReview(reviewData);

      setIsSubmitted(true);
    } catch (error) {
      console.error("Review submission failed:", error);
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleClose() {
    setIsFormOpen(false);
    setIsSubmitted(false);
    setRating(0);
    setName("");
    setSaree("");
    setExperience("");
    setSubmitError("");
  }

  return (
    <div className="mt-16 border-t border-[#F7F2E9]/20 pt-12 text-center">
      <p className="mb-3 text-[10px] tracking-[0.3em] text-[#B89A65]">
        YOUR STORY MATTERS
      </p>

      <h3 className="font-serif text-3xl md:text-4xl">
        Share Your Experience
      </h3>

      <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#F7F2E9]/70">
        Every saree carries a story. We would love to hear yours.
      </p>

      {!isFormOpen && (
        <button
          type="button"
          onClick={() => setIsFormOpen(true)}
          className="mt-7 bg-[#F7F2E9] px-8 py-4 text-[10px] font-semibold tracking-[0.2em] text-[#542B31] transition-colors hover:bg-[#B89A65]"
        >
          SHARE YOUR STORY
        </button>
      )}

      {isFormOpen && (
        <div className="mx-auto mt-10 max-w-2xl bg-[#F7F2E9] p-6 text-left text-[#292820] md:p-10">
          {isSubmitted ? (
            <div className="py-8 text-center">
              <div className="mb-5 text-4xl text-[#B89A65]">✓</div>

              <h4 className="font-serif text-3xl text-[#542B31]">
                Thank You!
              </h4>

              <p className="mt-3 text-sm leading-7 text-[#292820]/70">
                Your experience has been received successfully.
              </p>

              <p className="mt-3 text-xs text-[#292820]/50">
                Portfolio demo: your review is not saved to a database.
              </p>

              <button
                type="button"
                onClick={handleClose}
                className="mt-7 bg-[#542B31] px-8 py-3 text-[10px] tracking-[0.2em] text-[#F7F2E9] transition-colors hover:bg-[#3E1F24]"
              >
                CLOSE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-2 block text-xs font-medium tracking-wide">
                  YOUR NAME
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your name"
                  maxLength={60}
                  required
                  className="w-full border border-[#E9E1D5] bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-[#B89A65]"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs font-medium tracking-wide">
                  YOUR RATING
                </label>

                <div className="flex gap-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} out of 5`}
                      aria-pressed={rating === star}
                      className={`text-3xl transition-colors ${
                        star <= rating
                          ? "text-[#B89A65]"
                          : "text-[#D8D0C5]"
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium tracking-wide">
                  SAREE NAME
                </label>

                <input
                  type="text"
                  value={saree}
                  onChange={(event) => setSaree(event.target.value)}
                  placeholder="Which saree did you purchase?"
                  maxLength={100}
                  required
                  className="w-full border border-[#E9E1D5] bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-[#B89A65]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium tracking-wide">
                  YOUR EXPERIENCE
                </label>

                <textarea
                  value={experience}
                  onChange={(event) => setExperience(event.target.value)}
                  placeholder="Tell us about your experience..."
                  rows={5}
                  minLength={10}
                  maxLength={500}
                  required
                  className="w-full resize-none border border-[#E9E1D5] bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-[#B89A65]"
                />
                <p className="mt-1 text-right text-xs text-[#292820]/50">
                  {experience.length}/500
                </p>
              </div>

              {submitError && (
                <p role="alert" className="text-sm text-red-700">
                  {submitError}
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={
                    isSubmitting ||
                    rating === 0 ||
                    !name.trim() ||
                    !saree.trim() ||
                    experience.trim().length < 10
                  }
                  className="flex-1 bg-[#542B31] px-6 py-4 text-[10px] font-semibold tracking-[0.2em] text-[#F7F2E9] transition-colors hover:bg-[#3E1F24] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting ? "SUBMITTING..." : "SUBMIT REVIEW"}
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  disabled={isSubmitting}
                  className="border border-[#542B31] px-6 py-4 text-[10px] font-semibold tracking-[0.2em] text-[#542B31] transition-colors hover:bg-[#E9E1D5] disabled:opacity-50"
                >
                  CANCEL
                </button>
              </div>

              <p className="text-center text-xs text-[#292820]/50">
                Portfolio demo: reviews are not saved to a database.
              </p>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
