import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { heroesData, Hero } from '../data/heroes';
import { HeroCard } from '../components/HeroCard';
import { HeroDetail } from '../components/HeroDetail';
import { useGameStore } from '../store/gameStore';

export function HeroSelect() {
  const navigate = useNavigate();
  const { selectedHero, setSelectedHero, startBattle } = useGameStore();
  const [hoveredHero, setHoveredHero] = useState<Hero | null>(null);
  
  const handleSelect = (hero: Hero) => {
    setSelectedHero(hero);
    setHoveredHero(hero);
  };
  
  const handleConfirm = () => {
    startBattle();
    navigate('/battle');
  };
  
  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-8"
      style={{
        background: 'linear-gradient(135deg, #0F0F1A 0%, #1A1A2E 50%, #16213E 100%)'
      }}
    >
      <div className="text-center mb-8">
        <h1 
          className="text-5xl font-bold mb-2"
          style={{
            background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 30px rgba(255, 215, 0, 0.5)'
          }}
        >
          王者荣耀 1v1
        </h1>
        <p className="text-gray-400 text-lg">选择你的英雄，开始战斗！</p>
      </div>
      
      <div className="flex items-start gap-8">
        <div className="flex gap-6">
          {heroesData.map(hero => (
            <HeroCard
              key={hero.id}
              hero={hero}
              isSelected={selectedHero?.id === hero.id}
              onClick={() => handleSelect(hero)}
            />
          ))}
        </div>
        
        {hoveredHero && (
          <HeroDetail 
            hero={hoveredHero} 
            onConfirm={handleConfirm}
          />
        )}
      </div>
      
      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>💡 提示：点击英雄卡片查看详情</p>
      </div>
    </div>
  );
}
