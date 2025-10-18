'use client';

import React, { useState, useEffect } from 'react';

interface Product {
  id: string;
  name: string;
  type: string;
  profitability?: string;
  markup?: string;
  term: string;
  amount: string;
  description: string;
  badge?: string;
  icon: string;
  color: string;
}

interface UserProfile {
  ageGroup: 'young' | 'middle' | 'senior';
  engagementLevel: 'low' | 'medium' | 'high';
  incomeRange: 'low' | 'medium' | 'high';
  spendingHabits: 'conservative' | 'moderate' | 'aggressive';
}

const ProductRecommendations: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);

  // Zaman Bank products database
  const allProducts: Product[] = [
    {
      id: 'bnpl',
      name: 'BNPL (рассрочка)',
      type: 'Финансирование',
      markup: 'от 300 ₸',
      term: '1–12 мес',
      amount: '10,000–300,000 ₸',
      description: 'Быстрое финансирование для покупок с рассрочкой платежа',
      icon: '💳',
      color: 'blue'
    },
    {
      id: 'islamic-financing',
      name: 'Исламское финансирование',
      type: 'Финансирование',
      markup: 'от 6,000 ₸',
      term: '3–60 мес',
      amount: '100,000–5,000,000 ₸',
      description: 'Шариат-соответствующее финансирование для различных нужд',
      icon: '🕌',
      color: 'green'
    },
    {
      id: 'islamic-mortgage',
      name: 'Исламская ипотека',
      type: 'Финансирование',
      markup: 'от 200,000 ₸',
      term: '12–240 мес',
      amount: '3,000,000–75,000,000 ₸',
      description: 'Долгосрочное финансирование недвижимости по исламским принципам',
      icon: '🏠',
      color: 'purple'
    },
    {
      id: 'kopilka',
      name: 'Копилка',
      type: 'Инвестиционный',
      profitability: 'до 18%',
      term: '1–12 мес',
      amount: '1,000–20,000,000 ₸',
      description: 'Высокодоходные инвестиции с гибкими сроками',
      icon: '💰',
      color: 'yellow'
    },
    {
      id: 'wakala',
      name: 'Вакала',
      type: 'Инвестиционный',
      profitability: 'до 20%',
      term: '3–36 мес',
      amount: '50,000+ ₸',
      description: 'Премиум инвестиционный продукт с максимальной доходностью',
      icon: '📈',
      color: 'emerald'
    }
  ];

  // Simulate user profile generation
  const generateUserProfile = (): UserProfile => {
    const ageGroups: ('young' | 'middle' | 'senior')[] = ['young', 'middle', 'senior'];
    const engagementLevels: ('low' | 'medium' | 'high')[] = ['low', 'medium', 'high'];
    const incomeRanges: ('low' | 'medium' | 'high')[] = ['low', 'medium', 'high'];
    const spendingHabits: ('conservative' | 'moderate' | 'aggressive')[] = ['conservative', 'moderate', 'aggressive'];

    return {
      ageGroup: ageGroups[Math.floor(Math.random() * ageGroups.length)],
      engagementLevel: engagementLevels[Math.floor(Math.random() * engagementLevels.length)],
      incomeRange: incomeRanges[Math.floor(Math.random() * incomeRanges.length)],
      spendingHabits: spendingHabits[Math.floor(Math.random() * spendingHabits.length)]
    };
  };

  // Recommendation logic based on user profile
  const getRecommendations = (profile: UserProfile): Product[] => {
    let recommendations: Product[] = [];

    // Age-based recommendations
    if (profile.ageGroup === 'young') {
      recommendations.push(
        allProducts.find(p => p.id === 'bnpl')!,
        allProducts.find(p => p.id === 'kopilka')!
      );
    } else if (profile.ageGroup === 'middle') {
      recommendations.push(
        allProducts.find(p => p.id === 'islamic-mortgage')!,
        allProducts.find(p => p.id === 'wakala')!
      );
    }

    // Engagement-based recommendations
    if (profile.engagementLevel === 'high') {
      recommendations.push(
        allProducts.find(p => p.id === 'kopilka')!,
        allProducts.find(p => p.id === 'wakala')!
      );
    } else if (profile.engagementLevel === 'low') {
      recommendations.push(
        allProducts.find(p => p.id === 'bnpl')!
      );
    }

    // Income-based recommendations
    if (profile.incomeRange === 'high') {
      recommendations.push(
        allProducts.find(p => p.id === 'islamic-mortgage')!,
        allProducts.find(p => p.id === 'wakala')!
      );
    }

    // Remove duplicates and limit to 3 products
    const uniqueRecommendations = recommendations.filter((product, index, self) => 
      index === self.findIndex(p => p.id === product.id)
    );

    // Add badges based on profile
    return uniqueRecommendations.slice(0, 3).map(product => ({
      ...product,
      badge: profile.engagementLevel === 'high' ? 'Рекомендуется вам' : 
             profile.ageGroup === 'young' ? 'Популярно' : 'Лучший выбор'
    }));
  };

  useEffect(() => {
    const profile = generateUserProfile();
    setUserProfile(profile);
    setRecommendedProducts(getRecommendations(profile));
  }, []);

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'from-blue-500 to-blue-600',
      green: 'from-[#2D9A86] to-[#2D9A86]',
      purple: 'from-purple-500 to-purple-600',
      yellow: 'from-[#EEFE6D] to-[#EEFE6D]',
      emerald: 'from-emerald-500 to-emerald-600'
    };
    return colorMap[color as keyof typeof colorMap] || 'from-gray-500 to-gray-600';
  };

  const getBadgeColor = (badge: string) => {
    if (badge === 'Рекомендуется вам') return 'bg-[#2D9A86] text-white';
    if (badge === 'Популярно') return 'bg-[#EEFE6D] text-gray-800';
    return 'bg-purple-500 text-white';
  };

  if (!userProfile || recommendedProducts.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-gray-100 rounded-lg p-6 h-64"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Рекомендованные продукты для вас</h3>
          <p className="text-sm text-gray-600">На основе ваших привычек, уровня вовлеченности и финансовых целей</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-[#2D9A86] rounded-full"></div>
          <span className="text-sm text-gray-600">Персонализировано</span>
        </div>
      </div>

      {/* User Profile Indicator */}
      <div className="bg-gradient-to-r from-[#2D9A86] to-[#EEFE6D] rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <span className="text-lg">👤</span>
            </div>
            <div>
              <p className="font-semibold">Ваш профиль</p>
              <p className="text-sm opacity-90">
                {userProfile.ageGroup === 'young' ? 'Молодой клиент' : 
                 userProfile.ageGroup === 'middle' ? 'Средний возраст' : 'Зрелый клиент'} • 
                {userProfile.engagementLevel === 'high' ? 'Высокая активность' : 
                 userProfile.engagementLevel === 'medium' ? 'Средняя активность' : 'Низкая активность'}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90">Уровень вовлеченности</p>
            <div className="flex items-center space-x-2">
              <div className="w-20 bg-white bg-opacity-20 rounded-full h-2">
                <div 
                  className="bg-white rounded-full h-2 transition-all duration-500"
                  style={{ 
                    width: userProfile.engagementLevel === 'high' ? '80%' : 
                           userProfile.engagementLevel === 'medium' ? '50%' : '30%' 
                  }}
                ></div>
              </div>
              <span className="text-sm font-semibold">
                {userProfile.engagementLevel === 'high' ? '80%' : 
                 userProfile.engagementLevel === 'medium' ? '50%' : '30%'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {recommendedProducts.map((product) => (
          <div 
            key={product.id} 
            className="bg-gradient-to-br from-white to-gray-50 rounded-lg p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            {/* Product Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${getColorClasses(product.color)} rounded-full flex items-center justify-center`}>
                  <span className="text-white text-xl">{product.icon}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{product.name}</h4>
                  <p className="text-xs text-gray-500">{product.type}</p>
                </div>
              </div>
              {product.badge && (
                <span className={`px-2 py-1 text-xs rounded-full font-medium ${getBadgeColor(product.badge)}`}>
                  {product.badge}
                </span>
              )}
            </div>

            {/* Product Description */}
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              {product.description}
            </p>

            {/* Product Parameters */}
            <div className="space-y-2 mb-4">
              {product.profitability && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Доходность:</span>
                  <span className="font-semibold text-green-600">{product.profitability}</span>
                </div>
              )}
              {product.markup && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Наценка:</span>
                  <span className="font-semibold text-blue-600">{product.markup}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Срок:</span>
                <span className="font-semibold text-gray-900">{product.term}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Сумма:</span>
                <span className="font-semibold text-gray-900">{product.amount}</span>
              </div>
            </div>

            {/* Learn More Button */}
            <button className={`w-full py-2 rounded-lg hover:opacity-90 transition-all duration-200 text-sm font-medium transform hover:scale-105 ${
              product.color === 'yellow' 
                ? 'bg-[#EEFE6D] text-gray-800' 
                : `bg-gradient-to-r ${getColorClasses(product.color)} text-white`
            }`}>
              Подробнее
            </button>
          </div>
        ))}
      </div>

      {/* AI Explanation */}
      <div className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-6 border border-gray-100">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white text-lg">🤖</span>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
              AI-анализ рекомендаций
              <span className="ml-2 px-2 py-1 bg-[#2D9A86] bg-opacity-10 text-[#2D9A86] text-xs rounded-full">Powered by AI</span>
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              AI-модуль анализирует вашу активность и предлагает наиболее подходящие исламские продукты от Zaman Bank. 
              Рекомендации основаны на вашем профиле клиента, уровне вовлеченности и финансовых целях.
            </p>
            <div className="mt-3 flex items-center space-x-4 text-xs text-gray-500">
              <span className="flex items-center">
                <div className="w-2 h-2 bg-[#2D9A86] rounded-full mr-2"></div>
                Персонализированный подбор
              </span>
              <span className="flex items-center">
                <div className="w-2 h-2 bg-[#EEFE6D] rounded-full mr-2"></div>
                Шариат-соответствие
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductRecommendations;

