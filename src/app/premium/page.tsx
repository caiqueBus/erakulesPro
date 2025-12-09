'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Crown, 
  Check, 
  Zap, 
  TrendingUp, 
  Heart, 
  Brain,
  Apple,
  Dumbbell,
  Star,
  X
} from 'lucide-react';

export default function Premium() {
  const router = useRouter();

  const plans = [
    {
      name: 'Semanal',
      price: 'R$ 19,90',
      period: '/semana',
      savings: null,
      popular: false
    },
    {
      name: 'Mensal',
      price: 'R$ 49,90',
      period: '/mês',
      savings: 'Economize 37%',
      popular: true
    },
    {
      name: 'Anual',
      price: 'R$ 399,90',
      period: '/ano',
      savings: 'Economize 58% - Melhor oferta!',
      popular: false
    }
  ];

  const premiumFeatures = [
    {
      icon: Dumbbell,
      title: 'Treinos Personalizados',
      description: 'Planos semanais automáticos adaptados ao seu nível',
      free: false
    },
    {
      icon: Apple,
      title: 'Nutrição Completa',
      description: 'Planos alimentares e lista de compras inteligente',
      free: false
    },
    {
      icon: Brain,
      title: 'Modo Mentalidade',
      description: 'Meditações guiadas e exercícios de foco',
      free: false
    },
    {
      icon: TrendingUp,
      title: 'Relatórios Avançados',
      description: 'Gráficos detalhados de calorias, peso e medidas',
      free: false
    },
    {
      icon: Heart,
      title: 'Hábitos Ilimitados',
      description: 'Acompanhe quantos hábitos quiser',
      free: false
    },
    {
      icon: Star,
      title: 'Sem Anúncios',
      description: 'Experiência premium sem interrupções',
      free: false
    }
  ];

  const freeFeatures = [
    'Dashboard básico',
    '5 treinos gratuitos',
    'Até 3 hábitos por dia',
    'Registro manual de refeições',
    'Gráfico semanal simples'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-6 py-8">
        <button
          onClick={() => router.back()}
          className="mb-4 text-white/90 hover:text-white"
        >
          ← Voltar
        </button>
        <div className="text-center">
          <Crown className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Erakules Premium</h1>
          <p className="text-yellow-100 text-lg">
            Desbloqueie todo o potencial da sua jornada
          </p>
        </div>
      </div>

      <div className="px-6 py-8 space-y-8">
        {/* Benefits */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            O que você ganha com Premium
          </h2>
          <div className="space-y-3">
            {premiumFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="border-2 border-yellow-200">
                  <CardContent className="pt-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-yellow-100 rounded-lg">
                        <IconComponent className="w-6 h-6 text-yellow-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {feature.description}
                        </p>
                      </div>
                      <Crown className="w-5 h-5 text-yellow-500" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Comparison */}
        <Card>
          <CardHeader>
            <CardTitle>Gratuito vs Premium</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-3 flex items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                  Plano Gratuito
                </h3>
                <div className="space-y-2 ml-4">
                  {freeFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-600">
                      <Check className="w-4 h-4 mr-2 text-gray-400" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-3 flex items-center">
                  <Crown className="w-4 h-4 text-yellow-500 mr-2" />
                  Plano Premium
                </h3>
                <div className="space-y-2 ml-4">
                  <div className="flex items-center text-sm text-green-600 font-medium">
                    <Check className="w-4 h-4 mr-2" />
                    Tudo do plano gratuito +
                  </div>
                  {premiumFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-900">
                      <Check className="w-4 h-4 mr-2 text-green-500" />
                      {feature.title}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Plans */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            Escolha seu plano
          </h2>
          <div className="space-y-4">
            {plans.map((plan, index) => (
              <Card 
                key={index}
                className={`relative ${
                  plan.popular 
                    ? 'border-2 border-yellow-400 shadow-lg' 
                    : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600">
                      Mais Popular
                    </Badge>
                  </div>
                )}
                <CardContent className="pt-6">
                  <div className="text-center mb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline justify-center">
                      <span className="text-3xl font-bold text-gray-900">
                        {plan.price}
                      </span>
                      <span className="text-gray-600 ml-1">{plan.period}</span>
                    </div>
                    {plan.savings && (
                      <p className="text-sm text-green-600 font-medium mt-2">
                        {plan.savings}
                      </p>
                    )}
                  </div>
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700'
                        : 'bg-green-500 hover:bg-green-600'
                    }`}
                  >
                    Assinar Agora
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="flex justify-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-800 italic">
                "O Premium transformou minha rotina. Os treinos personalizados e o acompanhamento nutricional fizeram toda a diferença!"
              </p>
              <p className="text-sm text-gray-600 font-medium">
                - Maria Silva, usuária Premium há 3 meses
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Guarantee */}
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Zap className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900">Garantia de 7 dias</h3>
              <p className="text-sm text-gray-600">
                Não gostou? Devolvemos seu dinheiro sem perguntas. Experimente sem riscos!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* FAQ */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Perguntas Frequentes
          </h2>
          <div className="space-y-3">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Posso cancelar a qualquer momento?</h3>
                <p className="text-sm text-gray-600">
                  Sim! Você pode cancelar sua assinatura quando quiser, sem taxas ou multas.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">O que acontece após o cancelamento?</h3>
                <p className="text-sm text-gray-600">
                  Você volta para o plano gratuito e mantém acesso às funcionalidades básicas.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Posso mudar de plano depois?</h3>
                <p className="text-sm text-gray-600">
                  Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Final */}
        <Card className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white border-0">
          <CardContent className="pt-6 text-center space-y-4">
            <Crown className="w-12 h-12 mx-auto" />
            <h2 className="text-2xl font-bold">
              Comece sua transformação hoje
            </h2>
            <p className="text-yellow-100">
              Junte-se a milhares de pessoas que já alcançaram seus objetivos
            </p>
            <Button
              size="lg"
              className="w-full bg-white text-yellow-600 hover:bg-gray-100 font-bold"
            >
              Assinar Premium Agora
            </Button>
            <p className="text-xs text-yellow-100">
              Cancele quando quiser • Garantia de 7 dias
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
