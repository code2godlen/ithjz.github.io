import { Hero, getTypeName, getTypeColor } from '../data/heroes';

interface HeroDetailProps {
  hero: Hero;
  onConfirm: () => void;
}

export function HeroDetail({ hero, onConfirm }: HeroDetailProps) {
  return (
    <div 
      className="w-80 p-6 rounded-2xl"
      style={{
        background: 'linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)',
        border: `2px solid ${hero.color}`,
        boxShadow: `0 0 40px ${hero.color}30`
      }}
    >
      <div className="text-center mb-6">
        <div 
          className="w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center text-5xl"
          style={{ 
            backgroundColor: `${hero.color}20`,
            border: `3px solid ${hero.color}`,
            boxShadow: `0 0 20px ${hero.color}40`
          }}
        >
          {hero.avatar}
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-1">
          {hero.title}·{hero.name}
        </h2>
        
        <span 
          className="inline-block px-3 py-1 rounded-full text-sm font-bold"
          style={{ 
            backgroundColor: getTypeColor(hero.type),
            color: '#FFF'
          }}
        >
          {getTypeName(hero.type)}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-gray-800/50 rounded-lg p-3 text-center">
          <div className="text-red-400 text-lg mb-1">❤️</div>
          <div className="text-white font-bold">{hero.maxHp}</div>
          <div className="text-gray-400 text-xs">生命值</div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-3 text-center">
          <div className="text-yellow-400 text-lg mb-1">⚔️</div>
          <div className="text-white font-bold">{hero.attack}</div>
          <div className="text-gray-400 text-xs">攻击力</div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-3 text-center">
          <div className="text-blue-400 text-lg mb-1">🛡️</div>
          <div className="text-white font-bold">{hero.defense}</div>
          <div className="text-gray-400 text-xs">防御力</div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-3 text-center">
          <div className="text-green-400 text-lg mb-1">💨</div>
          <div className="text-white font-bold">{hero.speed}</div>
          <div className="text-gray-400 text-xs">移动速度</div>
        </div>
      </div>
      
      <div className="mb-6">
        <h3 className="text-white font-bold mb-3 flex items-center gap-2">
          <span className="text-yellow-400">✨</span> 技能列表
        </h3>
        <div className="space-y-2">
          {hero.skills.map((skill, index) => (
            <div 
              key={skill.id}
              className="bg-gray-800/50 rounded-lg p-3"
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{skill.icon}</span>
                  <span className="text-white font-bold">{skill.name}</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-blue-400">CD: {skill.cooldown}s</span>
                  {skill.damage > 0 && (
                    <span className="text-red-400">伤害: {skill.damage}</span>
                  )}
                </div>
              </div>
              <p className="text-gray-400 text-sm">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
      
      <button
        onClick={onConfirm}
        className="w-full py-3 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105"
        style={{
          background: `linear-gradient(135deg, ${hero.color} 0%, ${hero.color}80 100%)`,
          color: '#1A1A2E',
          boxShadow: `0 0 20px ${hero.color}60`
        }}
      >
        确认选择
      </button>
    </div>
  );
}
