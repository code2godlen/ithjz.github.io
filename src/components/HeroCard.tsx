import { Hero, getTypeName, getTypeColor } from '../data/heroes';

interface HeroCardProps {
  hero: Hero;
  isSelected: boolean;
  onClick: () => void;
}

export function HeroCard({ hero, isSelected, onClick }: HeroCardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        relative w-48 p-4 rounded-xl cursor-pointer transition-all duration-300
        ${isSelected 
          ? 'scale-110 shadow-2xl border-2' 
          : 'hover:scale-105 shadow-lg border border-gray-700'
        }
      `}
      style={{
        background: `linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)`,
        borderColor: isSelected ? hero.color : undefined,
        boxShadow: isSelected ? `0 0 30px ${hero.color}40` : undefined
      }}
    >
      <div 
        className="absolute top-2 right-2 px-2 py-1 rounded text-xs font-bold"
        style={{ 
          backgroundColor: getTypeColor(hero.type),
          color: '#FFF'
        }}
      >
        {getTypeName(hero.type)}
      </div>
      
      <div 
        className="w-20 h-20 mx-auto mb-3 rounded-full flex items-center justify-center text-4xl"
        style={{ 
          backgroundColor: `${hero.color}20`,
          border: `2px solid ${hero.color}`
        }}
      >
        {hero.avatar}
      </div>
      
      <h3 className="text-center text-lg font-bold text-white mb-1">
        {hero.title}·{hero.name}
      </h3>
      
      <div className="grid grid-cols-2 gap-2 text-xs text-gray-400 mt-3">
        <div className="flex items-center gap-1">
          <span className="text-red-400">❤️</span>
          <span>{hero.maxHp}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-yellow-400">⚔️</span>
          <span>{hero.attack}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-blue-400">🛡️</span>
          <span>{hero.defense}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-green-400">💨</span>
          <span>{hero.speed}</span>
        </div>
      </div>
      
      {isSelected && (
        <div 
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold"
          style={{ 
            backgroundColor: hero.color,
            color: '#1A1A2E'
          }}
        >
          已选择
        </div>
      )}
    </div>
  );
}
