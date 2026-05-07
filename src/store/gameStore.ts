import { create } from 'zustand';
import { Hero, heroesData } from '../data/heroes';

interface BattleStats {
  damageDealt: number;
  skillsUsed: number;
  battleTime: number;
}

interface GameState {
  currentScreen: 'select' | 'battle' | 'result';
  selectedHero: Hero | null;
  enemyHero: Hero | null;
  battleResult: 'win' | 'lose' | null;
  battleStats: BattleStats;
  playerPosition: { x: number; y: number };
  enemyPosition: { x: number; y: number };
  playerHp: number;
  enemyHp: number;
  playerCooldowns: number[];
  enemyCooldowns: number[];
  isInvincible: boolean;
  isBuffed: boolean;
  enemySlowdown: boolean;
  
  setSelectedHero: (hero: Hero) => void;
  setEnemyHero: (hero: Hero) => void;
  startBattle: () => void;
  endBattle: (result: 'win' | 'lose') => void;
  resetGame: () => void;
  updatePlayerPosition: (x: number, y: number) => void;
  updateEnemyPosition: (x: number, y: number) => void;
  updatePlayerHp: (hp: number) => void;
  updateEnemyHp: (hp: number) => void;
  updatePlayerCooldown: (index: number, cooldown: number) => void;
  updateEnemyCooldown: (index: number, cooldown: number) => void;
  updateBattleStats: (stats: Partial<BattleStats>) => void;
  setInvincible: (value: boolean) => void;
  setBuffed: (value: boolean) => void;
  setEnemySlowdown: (value: boolean) => void;
}

const getRandomEnemy = (excludeId: string): Hero => {
  const availableHeroes = heroesData.filter(h => h.id !== excludeId);
  return availableHeroes[Math.floor(Math.random() * availableHeroes.length)];
};

export const useGameStore = create<GameState>((set, get) => ({
  currentScreen: 'select',
  selectedHero: null,
  enemyHero: null,
  battleResult: null,
  battleStats: {
    damageDealt: 0,
    skillsUsed: 0,
    battleTime: 0
  },
  playerPosition: { x: 150, y: 300 },
  enemyPosition: { x: 650, y: 300 },
  playerHp: 1000,
  enemyHp: 1000,
  playerCooldowns: [0, 0, 0],
  enemyCooldowns: [0, 0, 0],
  isInvincible: false,
  isBuffed: false,
  enemySlowdown: false,

  setSelectedHero: (hero) => set({ selectedHero: hero }),
  
  setEnemyHero: (hero) => set({ enemyHero: hero }),
  
  startBattle: () => {
    const { selectedHero } = get();
    if (!selectedHero) return;
    
    const enemy = getRandomEnemy(selectedHero.id);
    set({
      currentScreen: 'battle',
      enemyHero: enemy,
      playerPosition: { x: 150, y: 300 },
      enemyPosition: { x: 650, y: 300 },
      playerHp: selectedHero.maxHp,
      enemyHp: enemy.maxHp,
      playerCooldowns: [0, 0, 0],
      enemyCooldowns: [0, 0, 0],
      battleStats: {
        damageDealt: 0,
        skillsUsed: 0,
        battleTime: 0
      },
      isInvincible: false,
      isBuffed: false,
      enemySlowdown: false
    });
  },
  
  endBattle: (result) => set({ 
    currentScreen: 'result', 
    battleResult: result 
  }),
  
  resetGame: () => set({
    currentScreen: 'select',
    selectedHero: null,
    enemyHero: null,
    battleResult: null,
    battleStats: {
      damageDealt: 0,
      skillsUsed: 0,
      battleTime: 0
    }
  }),
  
  updatePlayerPosition: (x, y) => set({ playerPosition: { x, y } }),
  updateEnemyPosition: (x, y) => set({ enemyPosition: { x, y } }),
  updatePlayerHp: (hp) => set({ playerHp: Math.max(0, hp) }),
  updateEnemyHp: (hp) => set({ enemyHp: Math.max(0, hp) }),
  updatePlayerCooldown: (index, cooldown) => {
    const cooldowns = [...get().playerCooldowns];
    cooldowns[index] = cooldown;
    set({ playerCooldowns: cooldowns });
  },
  updateEnemyCooldown: (index, cooldown) => {
    const cooldowns = [...get().enemyCooldowns];
    cooldowns[index] = cooldown;
    set({ enemyCooldowns: cooldowns });
  },
  updateBattleStats: (stats) => set({
    battleStats: { ...get().battleStats, ...stats }
  }),
  setInvincible: (value) => set({ isInvincible: value }),
  setBuffed: (value) => set({ isBuffed: value }),
  setEnemySlowdown: (value) => set({ enemySlowdown: value })
}));
