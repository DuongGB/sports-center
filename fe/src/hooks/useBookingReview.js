import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { reviewService } from "@/services/reviewService";

export function useBookingReview(bookingId, onClose) {
  const [review, setReview] = useState(null);

  useEffect(() => {
    if (!bookingId) return;
    let active = true;

    reviewService.getReviewByBookingId(bookingId)
      .then((res) => {
        if (!active) return;
        if (!res.success || !res.data?.id) {
          toast.error("Không thể tải đánh giá");
          onClose();
          return;
        }
        setReview(res.data);
      })
      .catch((err) => {
        if (!active) return;
        console.error(err);
        toast.error("Lỗi khi tải đánh giá");
        onClose();
      });

    return () => {
      active = false;
    };
  }, [bookingId, onClose]);

  return review;
}
