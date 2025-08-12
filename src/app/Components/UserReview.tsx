import React from "react";
import UserReviewCart from "./UserReviewCarts/UserReviewCart";

function UserReview() {
  const ReviewData = [
    {
      review:
        "“This app effortlessly transformed my room with stunning ideas I hadn’t considered. It’s a total game-changer!”",
      author: "Andrea S.",
      rating: 5,
    },
    {
      review:
        "“With limited design skills, this app was a lifesaver! The AI offered countless beautiful options, and I found the perfect design. Truly impressed!”",
      author: "Michael T.",
      rating: 5,
    },
    {
      review:
        "“This app is like having a personal interior designer in my pocket! The AI’s suggestions were both visually appealing and practical. My room looks magazine-worthy now. Thank you!”",
      author: "Ryan G.",
      rating: 5,
    },
  ];

  return (
    <section className="w-full pb-16 pt-7 md:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What our users are saying <span className="text-blue-600">👋</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have transformed their
            spaces with Home AI
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
          {ReviewData.map((item, index) => (
            <UserReviewCart
              key={index}
              review={item.review}
              author={item.author}
              rating={item.rating}
            />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 md:mt-16">
          <p className="text-gray-600 text-lg mb-4">
            Ready to transform your space?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="text-sm text-gray-500 bg-white px-4 py-2 rounded-full border border-gray-200">
              ⭐ 4.9/5 from 2,000+ reviews
            </div>
            <div className="text-sm text-gray-500 bg-white px-4 py-2 rounded-full border border-gray-200">
              🚀 50,000+ rooms redesigned
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UserReview;
