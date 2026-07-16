"use client";

import { useSearchParams } from "next/dist/client/components/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";

const page = () => {
  const [showConfetti, setShowConfetti] = useState(false);

  const queryParams = useSearchParams();
  const orderNumber = queryParams.get("ordernumber");

  useEffect(() => {
    setShowConfetti(true);
  }, []);

  return (
    <div className="relative flex items-center justify-center min-h-screen  overflow-hidden">
      {/* Confetti Shower */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 40 }).map((_, i) => (
            <span
              key={i}
              className="absolute w-2 h-4 opacity-80 animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                backgroundColor: `hsl(${Math.random() * 360}, 100%, 50%)`,
              }}
            />
          ))}
        </div>
      )}

      {/* Success Card */}
      <div className="z-10 bg-white shadow-2xl rounded-2xl p-5 text-center animate-fade-in-up">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          🎉 Payment Successfull!
        </h1>
        <p className="text-gray-700 text-lg">Thank you for your payment.</p>
        <p className="text-gray-700 text-lg">
          Your order has been placed successfully.
        </p>
        <p className="text-gray-700 text-lg">
          Please note your order number:{" "}
          <span className="font-mono bg-gray-100 px-2 py-1 rounded">
            {orderNumber}
          </span>
        </p>

        <button className="mt-6 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-300 active:scale-95">
          <Link href="./">Continue Shopping</Link>
        </button>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes confetti {
          0% {
            transform: translateY(-100vh) rotate(0deg);
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
          }
        }

        .animate-confetti {
          animation: confetti 3s linear infinite;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default page;
