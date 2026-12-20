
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
    <div className="mt-14 border-t border-[#F7F2E9]/20 pt-10 text-center sm:mt-16 sm:pt-12">

      {/* Section Heading */}
      <p className="mb-3 text-[9px] tracking-[0.3em] text-[#B89A65] md:text-[10px]">
        YOUR STORY MATTERS
      </p>

      <h3 className="font-serif text-3xl leading-tight sm:text-4xl">
        Share Your Experience
      </h3>

      <p className="mx-auto mt-3 max-w-xl text-[13px] leading-7 text-[#F7F2E9]/70 md:text-sm">
        Every saree carries a story. We would love to hear yours.
      </p>

      {/* Open Form Button */}
      {!isFormOpen && (
        <button
          type="button"
          onClick={() => setIsFormOpen(true)}
          className="mt-7 bg-[#F7F2E9] px-7 py-4 text-[9px] font-semibold tracking-[0.2em] text-[#542B31] transition-colors duration-300 hover:bg-[#B89A65] sm:px-8 sm:text-[10px]"
        >
          SHARE YOUR STORY
        </button>
      )}

      {/* Review Form */}
      {isFormOpen && (
        <div className="mx-auto mt-8 max-w-2xl bg-[#F7F2E9] p-5 text-left text-[#292820] sm:mt-10 sm:p-8 md:p-10">

          {isSubmitted ? (
            <div className="py-8 text-center">

              <div className="mb-5 text-4xl text-[#B89A65]">
                ✓
              </div>

              <h4 className="font-serif text-3xl text-[#542B31]">
                Thank You!
              </h4>

              <p className="mt-3 text-sm leading-7 text-[#292820]/70">
                Your experience has been received successfully.
              </p>

              <p className="mt-3 text-xs leading-6 text-[#292820]/50">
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
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">

              {/* Name */}
              <div>
                <label className="mb-2 block text-[10px] font-semibold tracking-[0.15em] text-[#542B31]">
                  YOUR NAME
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your name"
                  maxLength={60}
                  required
                  className="h-12 w-full border border-[#E9E1D5] bg-white px-4 text-[13px] text-[#292820] outline-none transition-colors placeholder:text-[#292820]/40 focus:border-[#B89A65]"
                />
              </div>

              {/* Rating */}
              <div>
                <label className="mb-3 block text-[10px] font-semibold tracking-[0.15em] text-[#542B31]">
                  YOUR RATING
                </label>

                <div className="flex items-center gap-2 sm:gap-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => {
                        setRating(star);
                        setSubmitError("");
                      }}
                      aria-label={`Rate ${star} out of 5`}
                      aria-pressed={rating === star}
                      className={`flex h-10 w-10 items-center justify-center text-3xl transition-colors sm:h-11 sm:w-11 ${
                        star <= rating
                          ? "text-[#B89A65]"
                          : "text-[#D8D0C5] hover:text-[#B89A65]"
                      }`}
                    >
                      ★
                    </button>
                  ))}

                  {rating > 0 && (
                    <span className="ml-2 text-xs text-[#542B31]/70">
                      {rating}/5
                    </span>
                  )}
                </div>
              </div>

              {/* Saree Name */}
              <div>
                <label className="mb-2 block text-[10px] font-semibold tracking-[0.15em] text-[#542B31]">
                  SAREE NAME
                </label>

                <input
                  type="text"
                  value={saree}
                  onChange={(event) => setSaree(event.target.value)}
                  placeholder="Which saree did you purchase?"
                  maxLength={100}
                  required
                  className="h-12 w-full border border-[#E9E1D5] bg-white px-4 text-[13px] text-[#292820] outline-none transition-colors placeholder:text-[#292820]/40 focus:border-[#B89A65]"
                />
              </div>

              {/* Experience */}
              <div>
                <label className="mb-2 block text-[10px] font-semibold tracking-[0.15em] text-[#542B31]">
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
                  className="w-full resize-none border border-[#E9E1D5] bg-white px-4 py-3 text-[13px] leading-6 text-[#292820] outline-none transition-colors placeholder:text-[#292820]/40 focus:border-[#B89A65]"
                />

                <p className="mt-1 text-right text-[10px] text-[#292820]/50">
                  {experience.length}/500
                </p>
              </div>

              {/* Error */}
              {submitError && (
                <p
                  role="alert"
                  className="text-xs leading-5 text-red-700"
                >
                  {submitError}
                </p>
              )}

              {/* Actions */}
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
                  className="flex-1 bg-[#542B31] px-6 py-4 text-[9px] font-semibold tracking-[0.18em] text-[#F7F2E9] transition-colors hover:bg-[#3E1F24] disabled:cursor-not-allowed disabled:opacity-50 sm:text-[10px]"
                >
                  {isSubmitting ? "SUBMITTING..." : "SUBMIT REVIEW"}
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  disabled={isSubmitting}
                  className="border border-[#542B31] px-6 py-4 text-[9px] font-semibold tracking-[0.18em] text-[#542B31] transition-colors hover:bg-[#E9E1D5] disabled:opacity-50 sm:text-[10px]"
                >
                  CANCEL
                </button>

              </div>

              <p className="text-center text-[10px] leading-5 text-[#292820]/50">
                Portfolio demo: reviews are not saved to a database.
              </p>

            </form>
          )}
        </div>
      )}
    </div>
  );
}
