"use client";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import React from "react";

function PlanItemCard({ plan }) {
  const { user } = useUser();
  const router = useRouter();

  const handleFreeClick = () => {
    router.push("/dashboard"); // ✅ Change this path if needed
  };

  return (
    <div className="rounded-2xl border border-gray-200 p-6 shadow-sm sm:px-8 lg:p-12">
      <div className="text-center">
        <h2 className="text-lg font-medium text-gray-900">
          {plan.name} <span className="sr-only">Plan</span>
        </h2>

        {plan.branding && (
          <p className="text-sm text-gray-500">{plan.branding}</p>
        )}

        <p className="mt-2 sm:mt-4">
          <strong className="text-3xl font-bold text-gray-900 sm:text-4xl">
            {plan.cost === 0 ? "Free" : `₹${plan.cost}`}
          </strong>
          {plan.cost !== 0 && (
            <span className="text-sm font-medium text-gray-700">/month</span>
          )}
        </p>
      </div>

      <ul className="mt-6 space-y-2">
        {plan.offering.map((item, index) => (
          <li key={index} className="flex items-center gap-1 mb-2">
            <h2 className="text-gray-700">{item.value}</h2>
          </li>
        ))}
      </ul>

      {plan.cost === 0 ? (
        <button
          onClick={handleFreeClick}
          className="mt-8 block w-full rounded-full border border-indigo-600 bg-indigo-600 px-12 py-3 text-center text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring"
        >
          Get Started For Free
        </button>
      ) : (
        <a
          href={`${plan.paymentLink}?prefilled_email=${
            user?.primaryEmailAddress?.emailAddress || ""
          }`}
          target="_blank"
          className="mt-8 block rounded-full border border-indigo-600 bg-white px-12 py-3 text-center text-sm font-medium text-indigo-600 hover:ring-1 hover:ring-indigo-600 focus:outline-none focus:ring active:text-indigo-500"
        >
          Upgrade & Start
        </a>
      )}
    </div>
  );
}

export default PlanItemCard;
