import { Skill } from '../data/heroes';

interface SkillButtonProps {
  skill: Skill;
  cooldown: number;
  index: number;
  disabled: boolean;
}

export function SkillButton({ skill, cooldown, index, disabled }: SkillButtonProps) {
  const isOnCooldown = cooldown > 0;
  const keyLabels = ['J', 'K', 'L'];
  
  return (
    <div className="relative flex flex-col items-center">
      <button
        disabled={disabled || isOnCooldown}
        className={`
          w-16 h-16 rounded-full flex items-center justify-center text-2xl
          transition-all duration-200 relative overflow-hidden
          ${isOnCooldown || disabled
            ? 'opacity-50 cursor-not-allowed' 
            : 'hover:scale-110 cursor-pointer'
          }
        `}
        style={{
          background: isOnCooldown 
            ? '#333' 
            : `linear-gradient(135deg, ${skill.type === 'damage' ? '#E94560' : skill.type === 'control' ? '#00D9FF' : '#7B2CBF'} 0%, #1A1A2E 100%)`,
          border: `2px solid ${isOnCooldown ? '#555' : skill.type === 'damage' ? '#E94560' : skill.type === 'control' ? '#00D9FF' : '#7B2CBF'}`,
          boxShadow: isOnCooldown ? 'none' : `0 0 15px ${skill.type === 'damage' ? '#E94560' : skill.type === 'control' ? '#00D9FF' : '#7B2CBF'}50`
        }}
      >
        {skill.icon}
        
        {isOnCooldown && (
          <div 
            className="absolute inset-0 bg-black/70 flex items-center justify-center"
          >
            <span className="text-white font-bold text-lg">
              {Math.ceil(cooldown)}
            </span>
          </div>
        )}
      </button>
      
      <div 
        className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
        style={{
          backgroundColor: '#FFD700',
          color: '#1A1A2E'
        }}
      >
        {keyLabels[index]}
      </div>
      
      <div className="mt-2 text-center">
        <div className="text-white text-xs font-bold">{skill.name}</div>
        {skill.damage > 0 && (
          <div className="text-red-400 text-xs">{skill.damage}</div>
        )}
      </div>
    </div>
  );
}
