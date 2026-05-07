interface HealthBarProps {
  currentHp: number;
  maxHp: number;
  name: string;
  isPlayer: boolean;
  color: string;
}

export function HealthBar({ currentHp, maxHp, name, isPlayer, color }: HealthBarProps) {
  const hpPercent = (currentHp / maxHp) * 100;
  
  return (
    <div className={`flex items-center gap-4 ${isPlayer ? 'flex-row' : 'flex-row-reverse'}`}>
      <div 
        className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
        style={{ 
          backgroundColor: `${color}20`,
          border: `2px solid ${color}`
        }}
      >
        {isPlayer ? '👤' : '🤖'}
      </div>
      
      <div className={`flex-1 ${isPlayer ? 'text-left' : 'text-right'}`}>
        <div className="flex items-center justify-between mb-1">
          <span className="text-white font-bold">{name}</span>
          <span className="text-gray-400 text-sm">
            {Math.floor(currentHp)} / {maxHp}
          </span>
        </div>
        
        <div className="h-4 bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full transition-all duration-300 rounded-full"
            style={{ 
              width: `${hpPercent}%`,
              background: hpPercent > 50 
                ? 'linear-gradient(90deg, #4CAF50, #8BC34A)' 
                : hpPercent > 25 
                  ? 'linear-gradient(90deg, #FFC107, #FF9800)'
                  : 'linear-gradient(90deg, #F44336, #E91E63)'
            }}
          />
        </div>
      </div>
    </div>
  );
}
