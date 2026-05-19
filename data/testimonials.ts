export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  service: string;
  date: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: "review-1",
    name: "Robert M.",
    location: "Sebring, FL",
    rating: 5,
    comment: "Our AC completely stopped blowing cold air at 8:00 PM on a Friday. I called Advanced Air Systems, and a real human answered. Within 45 minutes, their tech arrived, diagnosed a bad capacitor, had it replaced, and the house was cooling down immediately. Extremely fast response and very honest pricing!",
    service: "Emergency AC Repair",
    date: "May 2026"
  },
  {
    id: "review-2",
    name: "Sarah T.",
    location: "Avon Park, FL",
    rating: 5,
    comment: "We upgraded our home to a high-efficiency Carrier heat pump. Advanced Air Systems gave us the best price and took care of everything including the local permits. The installation team was professional, clean, and courteous. Our monthly power bills have dropped by $80 already!",
    service: "AC Installation",
    date: "April 2026"
  },
  {
    id: "review-3",
    name: "David K.",
    location: "Lake Placid, FL",
    rating: 5,
    comment: "I have been using their annual maintenance plan for three years now. They are always on time, very thorough, and explain everything clearly. It's so reassuring to know my system is prepared before the summer heat really hits. Highly recommend their maintenance service!",
    service: "HVAC Maintenance",
    date: "March 2026"
  },
  {
    id: "review-4",
    name: "Linda G.",
    location: "Sebring, FL",
    rating: 5,
    comment: "Excellent experience from start to finish. The service technician took the time to check my air ducts and discovered a huge leak in the attic that was wasting cold air. They repaired it, and my bedroom is finally comfortable again. Very thorough work!",
    service: "Ductwork Services",
    date: "February 2026"
  },
  {
    id: "review-5",
    name: "James L.",
    location: "Avon Park, FL",
    rating: 5,
    comment: "Very professional team. They installed a REME HALO air purifier inside our system to help with my daughter's allergies. We have noticed a massive difference in dust levels and freshness in the house. Great customer service and outstanding technical knowledge.",
    service: "Indoor Air Quality",
    date: "January 2026"
  },
  {
    id: "review-6",
    name: "Patricia H.",
    location: "Lake Placid, FL",
    rating: 5,
    comment: "Our commercial rooftop unit went down on a busy Saturday afternoon at our restaurant. Advanced Air Systems dispatched their commercial technician immediately. He fixed the wiring and got our system back up in no time, saving our busy dinner service. True lifesavers!",
    service: "Commercial HVAC Services",
    date: "December 2025"
  }
];
