interface BattleStatsProps {
  damageDealt: number;
  skillsUsed: number;
  battleTime: number;
  isWinner: boolean;
}

export function BattleStats({ damageDealt, skillsUsed, battleTime, isWinner }: BattleStatsProps) {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <div 
      className="p-6 rounded-2xl"
      style={{
        background: 'linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)',
        border: `2px solid ${isWinner ? '#FFD700' : '#E94560'}`
      }}
    >
      <h3 className="text-white font-bold text-lg mb-4 text-center flex items-center justify-center gap-2">
        <span className="text-yellow-400">📊</span> 战斗数据
      </h3>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-3xl mb-1">⚔️</div>
          <div className="text-2xl font-bold text-white">{damageDealt}</div>
          <div className="text-gray-400 text-sm">总伤害</div>
        </div>
        
        <div className="text-center">
          <div className="text-3xl mb-1">✨</div>
          <div className="text-2xl font-bold text-white">{skillsUsed}</div>
          <div className="text-gray-400 text-sm">技能使用</div>
        </div>
        
        <div className="text-center">
          <div className="text-3xl mb-1">⏱️</div>
          <div className="text-2xl font-bold text-white">{formatTime(battleTime)}</div>
          <div className="text-gray-400 text-sm">战斗时长</div>
        </div>
      </div>
    </div>
  );
}
