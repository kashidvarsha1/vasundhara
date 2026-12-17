
export type ReviewSubmission = {
  name: string;
  rating: number;
  saree: string;
  experience: string;
};

export type Review = ReviewSubmission & {
  id: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};
