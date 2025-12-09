'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ChevronRight, Heart, Target, Zap } from 'lucide-react';

const onboardingSteps = [
  {
    id: 1,
    title: "Bem-vindo ao Erakules",
    description: "Transforme sua saúde com treinos personalizados, planos de nutrição e hábitos saudáveis.",
    icon: Heart,
    color: "text-red-500"
  },
  {
    id: 2,
    title: "Alcance seus objetivos",
    description: "Defina metas realistas e acompanhe seu progresso diariamente com ferramentas intuitivas.",
    icon: Target,
    color: "text-blue-500"
  },
  {
    id: 3,
    title: "Comece sua jornada",
    description: "Pronto para uma vida mais saudável? Vamos começar criando seu perfil personalizado.",
    icon: Zap,
    color: "text-green-500"
  }
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push('/auth');
    }
  };

  const handleSkip = () => {
    router.push('/auth');
  };

  const step = onboardingSteps[currentStep];
  const IconComponent = step.icon;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <div className="flex justify-between items-center p-6">
        <div className="flex space-x-2">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === currentStep ? 'bg-green-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
        <Button
          variant="ghost"
          onClick={handleSkip}
          className="text-gray-500"
        >
          Pular
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className={`w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-8`}>
          <IconComponent className={`w-10 h-10 ${step.color}`} />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {step.title}
        </h1>

        <p className="text-lg text-gray-600 max-w-sm leading-relaxed">
          {step.description}
        </p>
      </div>

      {/* Footer */}
      <div className="p-6">
        <Button
          onClick={handleNext}
          className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-lg"
        >
          {currentStep === onboardingSteps.length - 1 ? 'Começar' : 'Próximo'}
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}