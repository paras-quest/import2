import React from 'react';
import Icon from '../../../components/AppIcon';

const RegistrationProgress = ({ currentStep, totalSteps, steps }) => {
  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="mb-8">
      {/* Progress Bar */}
      <div className="relative">
        <div className="w-full bg-border rounded-full h-2 mb-4">
          <div
            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        
        {/* Step Indicators */}
        <div className="flex justify-between items-center">
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const isCompleted = stepNumber < currentStep;
            const isCurrent = stepNumber === currentStep;
            const isUpcoming = stepNumber > currentStep;

            return (
              <div key={step.id} className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                    isCompleted
                      ? 'bg-success text-white'
                      : isCurrent
                      ? 'bg-primary text-white ring-4 ring-primary-100' :'bg-muted text-text-secondary'
                  }`}
                >
                  {isCompleted ? (
                    <Icon name="Check" size={16} color="white" />
                  ) : (
                    stepNumber
                  )}
                </div>
                <span
                  className={`text-xs mt-2 font-medium transition-colors duration-300 ${
                    isCurrent ? 'text-primary' : isCompleted ? 'text-success' : 'text-text-secondary'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Current Step Info */}
      <div className="mt-6 text-center">
        <h3 className="text-lg font-heading font-semibold text-text-primary mb-1">
          {steps[currentStep - 1]?.title}
        </h3>
        <p className="text-sm text-text-secondary">
          {steps[currentStep - 1]?.description}
        </p>
      </div>
    </div>
  );
};

export default RegistrationProgress;