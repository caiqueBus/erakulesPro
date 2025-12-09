'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Home, 
  Dumbbell, 
  Apple, 
  Brain, 
  TrendingUp, 
  Crown, 
  User, 
  Settings,
  Droplets,
  Footprints,
  Smile,
  CheckCircle2,
  Lock
} from 'lucide-react';

export default function Dashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('home');
  const isPremium = false; // Simular usuário gratuito

  // Dados do dashboard
  const todayStats = {
    steps: 5432,
    stepsGoal: 10000,
    water: 6,
    waterGoal: 8,
    mood: 'Bem',
    habitsCompleted: 2,
    habitsTotal: 3
  };

  const renderHome = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Olá, Usuário!</h1>
          <p className="text-gray-600">Como você está hoje?</p>
        </div>
        {!isPremium && (
          <Button
            onClick={() => router.push('/premium')}
            className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700"
          >
            <Crown className="w-4 h-4 mr-2" />
            Premium
          </Button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Footprints className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Passos</p>
                <p className="text-xl font-bold">{todayStats.steps}</p>
              </div>
            </div>
            <Progress value={(todayStats.steps / todayStats.stepsGoal) * 100} className="mt-3" />
            <p className="text-xs text-gray-500 mt-1">Meta: {todayStats.stepsGoal}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-cyan-100 rounded-lg">
                <Droplets className="w-5 h-5 text-cyan-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Água</p>
                <p className="text-xl font-bold">{todayStats.water}/{todayStats.waterGoal}</p>
              </div>
            </div>
            <Progress value={(todayStats.water / todayStats.waterGoal) * 100} className="mt-3" />
            <p className="text-xs text-gray-500 mt-1">copos hoje</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Smile className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Humor</p>
                <p className="text-xl font-bold">{todayStats.mood}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Hábitos</p>
                <p className="text-xl font-bold">{todayStats.habitsCompleted}/{todayStats.habitsTotal}</p>
              </div>
            </div>
            <Progress value={(todayStats.habitsCompleted / todayStats.habitsTotal) * 100} className="mt-3" />
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button 
            onClick={() => setActiveTab('workouts')}
            className="w-full justify-start bg-green-500 hover:bg-green-600"
          >
            <Dumbbell className="w-4 h-4 mr-2" />
            Iniciar Treino
          </Button>
          <Button 
            onClick={() => setActiveTab('nutrition')}
            variant="outline" 
            className="w-full justify-start"
          >
            <Apple className="w-4 h-4 mr-2" />
            Registrar Refeição
          </Button>
          <Button 
            onClick={() => setActiveTab('mindset')}
            variant="outline" 
            className="w-full justify-start"
          >
            <Brain className="w-4 h-4 mr-2" />
            Meditação Rápida
          </Button>
        </CardContent>
      </Card>

      {/* Motivational Message */}
      <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
        <CardContent className="pt-6">
          <p className="text-center text-green-800 font-medium">
            "Você está 1% melhor que ontem."
          </p>
        </CardContent>
      </Card>
    </div>
  );

  const renderWorkouts = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Treinos</h1>
        <p className="text-gray-600">Escolha seu treino de hoje</p>
      </div>

      {/* Free Workouts */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Treinos Gratuitos</h2>
        {[
          { name: 'Treino Rápido 10min', duration: '10 min', level: 'Iniciante' },
          { name: 'Cardio Básico', duration: '15 min', level: 'Iniciante' },
          { name: 'Alongamento Matinal', duration: '8 min', level: 'Todos' },
          { name: 'Força para Iniciantes', duration: '20 min', level: 'Iniciante' },
          { name: 'Yoga Relaxante', duration: '12 min', level: 'Todos' }
        ].map((workout, index) => (
          <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-900">{workout.name}</h3>
                  <div className="flex space-x-3 mt-1">
                    <Badge variant="secondary">{workout.duration}</Badge>
                    <Badge variant="outline">{workout.level}</Badge>
                  </div>
                </div>
                <Button size="sm" className="bg-green-500 hover:bg-green-600">
                  Iniciar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Premium Workouts */}
      <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Crown className="w-5 h-5 mr-2 text-yellow-600" />
              Treinos Premium
            </CardTitle>
            <Lock className="w-5 h-5 text-yellow-600" />
          </div>
          <CardDescription>
            Desbloqueie treinos personalizados e biblioteca completa
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={() => router.push('/premium')}
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700"
          >
            Assinar Premium
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderNutrition = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Nutrição</h1>
        <p className="text-gray-600">Registre suas refeições</p>
      </div>

      {/* Meal Log */}
      <Card>
        <CardHeader>
          <CardTitle>Refeições de Hoje</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {['Café da Manhã', 'Almoço', 'Jantar'].map((meal, index) => (
            <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
              <div>
                <p className="font-medium">{meal}</p>
                <p className="text-sm text-gray-500">Não registrado</p>
              </div>
              <Button size="sm" variant="outline">
                Adicionar
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Premium Nutrition */}
      <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Crown className="w-5 h-5 mr-2 text-yellow-600" />
              Nutrição Premium
            </CardTitle>
            <Lock className="w-5 h-5 text-yellow-600" />
          </div>
          <CardDescription>
            Planos alimentares completos e sugestões personalizadas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 mb-4 text-sm">
            <li className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
              Planos semanais automáticos
            </li>
            <li className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
              Lista de compras inteligente
            </li>
            <li className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
              Receitas saudáveis ilimitadas
            </li>
          </ul>
          <Button 
            onClick={() => router.push('/premium')}
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700"
          >
            Assinar Premium
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderMindset = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mentalidade</h1>
        <p className="text-gray-600">Cuide da sua mente</p>
      </div>

      {/* Free Content */}
      <Card>
        <CardHeader>
          <CardTitle>Exercícios Gratuitos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">Respiração 5 minutos</h3>
            <p className="text-sm text-gray-600 mb-3">Técnica simples para relaxar</p>
            <Button size="sm" className="bg-green-500 hover:bg-green-600">
              Começar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Premium Mindset */}
      <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Crown className="w-5 h-5 mr-2 text-yellow-600" />
              Modo Mentalidade Premium
            </CardTitle>
            <Lock className="w-5 h-5 text-yellow-600" />
          </div>
          <CardDescription>
            Áudios guiados e meditações completas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 mb-4 text-sm">
            <li className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
              Meditações guiadas diárias
            </li>
            <li className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
              Exercícios de foco e concentração
            </li>
            <li className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
              Áudios para dormir melhor
            </li>
          </ul>
          <Button 
            onClick={() => router.push('/premium')}
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700"
          >
            Assinar Premium
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderProgress = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Progresso</h1>
        <p className="text-gray-600">Acompanhe sua evolução</p>
      </div>

      {/* Weekly Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Esta Semana</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">Treinos Completos</span>
                <span className="text-sm font-semibold">3/5</span>
              </div>
              <Progress value={60} />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">Hábitos Mantidos</span>
                <span className="text-sm font-semibold">5/7 dias</span>
              </div>
              <Progress value={71} />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">Meta de Água</span>
                <span className="text-sm font-semibold">6/7 dias</span>
              </div>
              <Progress value={86} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Premium Progress */}
      <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Crown className="w-5 h-5 mr-2 text-yellow-600" />
              Relatórios Premium
            </CardTitle>
            <Lock className="w-5 h-5 text-yellow-600" />
          </div>
          <CardDescription>
            Análises avançadas e evolução visual
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 mb-4 text-sm">
            <li className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
              Gráficos de calorias e peso
            </li>
            <li className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
              Medidas corporais detalhadas
            </li>
            <li className="flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
              Comparação de fotos (antes/depois)
            </li>
          </ul>
          <Button 
            onClick={() => router.push('/premium')}
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700"
          >
            Assinar Premium
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Perfil</h1>
        <p className="text-gray-600">Suas informações</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Usuário</h2>
              <p className="text-gray-600">usuario@email.com</p>
              {!isPremium && (
                <Badge className="mt-1">Plano Gratuito</Badge>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <Settings className="w-4 h-4 mr-2" />
              Configurações
            </Button>
            <Button 
              onClick={() => router.push('/premium')}
              className="w-full justify-start bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700"
            >
              <Crown className="w-4 h-4 mr-2" />
              Assinar Premium
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start text-red-600 hover:text-red-700"
              onClick={() => router.push('/')}
            >
              Sair
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="flex-1 pb-20 px-4 pt-6">
        {activeTab === 'home' && renderHome()}
        {activeTab === 'workouts' && renderWorkouts()}
        {activeTab === 'nutrition' && renderNutrition()}
        {activeTab === 'mindset' && renderMindset()}
        {activeTab === 'progress' && renderProgress()}
        {activeTab === 'profile' && renderProfile()}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex justify-around items-center max-w-lg mx-auto">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'home' ? 'text-green-500' : 'text-gray-400'
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Início</span>
          </button>
          <button
            onClick={() => setActiveTab('workouts')}
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'workouts' ? 'text-green-500' : 'text-gray-400'
            }`}
          >
            <Dumbbell className="w-6 h-6" />
            <span className="text-xs">Treinos</span>
          </button>
          <button
            onClick={() => setActiveTab('nutrition')}
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'nutrition' ? 'text-green-500' : 'text-gray-400'
            }`}
          >
            <Apple className="w-6 h-6" />
            <span className="text-xs">Nutrição</span>
          </button>
          <button
            onClick={() => setActiveTab('mindset')}
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'mindset' ? 'text-green-500' : 'text-gray-400'
            }`}
          >
            <Brain className="w-6 h-6" />
            <span className="text-xs">Mente</span>
          </button>
          <button
            onClick={() => setActiveTab('progress')}
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'progress' ? 'text-green-500' : 'text-gray-400'
            }`}
          >
            <TrendingUp className="w-6 h-6" />
            <span className="text-xs">Progresso</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center space-y-1 ${
              activeTab === 'profile' ? 'text-green-500' : 'text-gray-400'
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs">Perfil</span>
          </button>
        </div>
      </div>
    </div>
  );
}
