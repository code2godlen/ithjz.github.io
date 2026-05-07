import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { GameEngine } from '../game/GameEngine';
import { HealthBar } from '../components/HealthBar';
import { SkillButton } from '../components/SkillButton';

export function Battle() {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const [battleTime, setBattleTime] = useState(0);
  
  const {
    selectedHero,
    enemyHero,
    playerPosition,
    enemyPosition,
    playerHp,
    enemyHp,
    playerCooldowns,
    endBattle,
    updateBattleStats
  } = useGameStore();
  
  useEffect(() => {
    if (!canvasRef.current || !selectedHero || !enemyHero) return;
    
    const canvas = canvasRef.current;
    canvas.width = 800;
    canvas.height = 500;
    
    const engine = new GameEngine(
      canvas,
      selectedHero,
      enemyHero,
      (state) => {
        useGameStore.setState(state);
      },
      (result) => {
        endBattle(result);
        navigate('/result');
      }
    );
    
    engineRef.current = engine;
    engine.start();
    
    const timer = setInterval(() => {
      setBattleTime(prev => prev + 1);
      updateBattleStats({ battleTime: battleTime + 1 });
    }, 1000);
    
    return () => {
      engine.stop();
      clearInterval(timer);
    };
  }, []);
  
  if (!selectedHero || !enemyHero) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <p className="text-white">加载中...</p>
      </div>
    );
  }
  
  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-4"
      style={{
        background: 'linear-gradient(135deg, #0F0F1A 0%, #1A1A2E 50%, #16213E 100%)'
      }}
    >
      <div className="w-full max-w-4xl mb-4">
        <div className="grid grid-cols-2 gap-8">
          <HealthBar
            currentHp={playerHp}
            maxHp={selectedHero.maxHp}
            name={selectedHero.name}
            isPlayer={true}
            color={selectedHero.color}
          />
          <HealthBar
            currentHp={enemyHp}
            maxHp={enemyHero.maxHp}
            name={enemyHero.name}
            isPlayer={false}
            color={enemyHero.color}
          />
        </div>
        
        <div className="text-center mt-2">
          <span className="text-yellow-400 font-bold">
            ⏱️ {Math.floor(battleTime / 60)}:{(battleTime % 60).toString().padStart(2, '0')}
          </span>
        </div>
      </div>
      
      <div 
        className="rounded-xl overflow-hidden"
        style={{
          boxShadow: '0 0 50px rgba(255, 215, 0, 0.2)'
        }}
      >
        <canvas 
          ref={canvasRef}
          className="block"
        />
      </div>
      
      <div className="mt-6 flex items-center gap-8">
        <div className="flex gap-4">
          {selectedHero.skills.map((skill, index) => (
            <SkillButton
              key={skill.id}
              skill={skill}
              cooldown={playerCooldowns[index]}
              index={index}
              disabled={playerHp <= 0}
            />
          ))}
        </div>
        
        <button
          onClick={() => {
            if (engineRef.current) {
              engineRef.current.normalAttack();
            }
          }}
          className="px-6 py-3 rounded-xl font-bold text-lg transition-all duration-200 hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
            color: '#1A1A2E',
            boxShadow: '0 0 20px rgba(255, 215, 0, 0.5)'
          }}
        >
          普通攻击 (空格)
        </button>
      </div>
      
      <div className="mt-6 text-center text-gray-400 text-sm">
        <p className="mb-2">🎮 操作说明</p>
        <p>WASD / 方向键 - 移动 | J/K/L - 技能 | 空格 - 普通攻击</p>
      </div>
    </div>
  );
}
