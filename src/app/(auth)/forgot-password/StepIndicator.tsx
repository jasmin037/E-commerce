"use client";

import { Mail, Lock, ShieldCheck } from "lucide-react";

interface StepIndicatorProps {
  currentStep: 1 | 2 | 3;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  const steps = [
    { icon: Mail },
    { icon: ShieldCheck },
    { icon: Lock },
  ];

  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {steps.map((step, index) => {
        const stepNum = index + 1;
        const isCompleted = stepNum < currentStep;
        const isActive = stepNum === currentStep;
        const Icon = step.icon;

        return (
          <div key={stepNum} className="flex items-center">
            {/* Circle */}
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                isCompleted
                  ? "bg-green-600 border-green-600 text-white"
                  : isActive
                  ? "bg-green-600 border-green-600 text-white shadow-lg shadow-green-600/30"
                  : "bg-white border-gray-200 text-gray-300"
              }`}
            >
              {isCompleted ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <Icon className="w-4 h-4" />
              )}
            </div>

            {/* Connector line */}
            {index < steps.length - 1 && (
              <div
                className={`w-10 h-0.5 transition-all duration-300 ${
                  isCompleted ? "bg-green-600" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
