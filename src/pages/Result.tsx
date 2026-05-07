import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { BattleStats } from '../components/BattleStats';

export function Result() {
  const navigate = useNavigate();
  const {
    selectedHero,
    enemyHero,
    battleResult,
    battleStats,
    resetGame
  } = useGameStore();
  
  const handlePlayAgain = () => {
    navigate('/battle');
  };
  
  const handleReselect = () => {
    resetGame();
    navigate('/');
  };
  
  if (!selectedHero || !enemyHero) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <p className="text-white">加载中...</p>
      </div>
    );
  }
  
  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-8"
      style={{
        background: 'linear-gradient(135deg, #0F0F1A 0%, #1A1A2E 50%, #16213E 100%)'
      }}
    >
      <div className="text-center mb-8">
        <div className="text-8xl mb-4">
          {battleResult === 'win' ? '🏆' : '💔'}
        </div>
        
        <h1 
          className="text-6xl font-bold mb-4"
          style={{
            color: battleResult === 'win' ? '#FFD700' : '#E94560',
            textShadow: `0 0 30px ${battleResult === 'win' ? 'rgba(255, 215, 0, 0.5)' : 'rgba(233, 69, 96, 0.5)'}`
          }}
        >
          {battleResult === 'win' ? '胜利！' : '失败...'}
        </h1>
        
        <p className="text-gray-400 text-lg">
          {battleResult === 'win' 
            ? '恭喜你击败了对手！' 
            : '不要气馁，再接再厉！'
          }
        </p>
      </div>
      
      <div className="flex items-center gap-8 mb-8">
        <div 
          className="text-center p-6 rounded-xl"
          style={{
            background: 'linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)',
            border: `2px solid ${selectedHero.color}`
          }}
        >
          <div 
            className="w-20 h-20 mx-auto mb-3 rounded-full flex items-center justify-center text-4xl"
            style={{ 
              backgroundColor: `${selectedHero.color}20`,
              border: `2px solid ${selectedHero.color}`
            }}
          >
            {selectedHero.avatar}
          </div>
          <div className="text-white font-bold">{selectedHero.name}</div>
          <div className="text-gray-400 text-sm">你的英雄</div>
        </div>
        
        <div className="text-4xl text-yellow-400 font-bold">VS</div>
        
        <div 
          className="text-center p-6 rounded-xl"
          style={{
            background: 'linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)',
            border: `2px solid ${enemyHero.color}`
          }}
        >
          <div 
            className="w-20 h-20 mx-auto mb-3 rounded-full flex items-center justify-center text-4xl"
            style={{ 
              backgroundColor: `${enemyHero.color}20`,
              border: `2px solid ${enemyHero.color}`
            }}
          >
            {enemyHero.avatar}
          </div>
          <div className="text-white font-bold">{enemyHero.name}</div>
          <div className="text-gray-400 text-sm">敌方英雄</div>
        </div>
      </div>
      
      <div className="w-full max-w-md mb-8">
        <BattleStats
          damageDealt={battleStats.damageDealt}
          skillsUsed={battleStats.skillsUsed}
          battleTime={battleStats.battleTime}
          isWinner={battleResult === 'win'}
        />
      </div>
      
      <div className="flex gap-4">
        <button
          onClick={handlePlayAgain}
          className="px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
            color: '#1A1A2E',
            boxShadow: '0 0 20px rgba(255, 215, 0, 0.5)'
          }}
        >
          🔄 再来一局
        </button>
        
        <button
          onClick={handleReselect}
          className="px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #7B2CBF 0%, #9B59B6 100%)',
            color: '#FFF',
            boxShadow: '0 0 20px rgba(123, 44, 191, 0.5)'
          }}
        >
          👥 重新选择英雄
        </button>
      </div>
    </div>
  );
}
