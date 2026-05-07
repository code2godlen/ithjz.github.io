# 王者荣耀1v1单挑对战游戏 - 技术架构文档

## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend["前端层"]
        A["React应用"]
        B["游戏引擎组件"]
        C["状态管理"]
    end
    
    subgraph GameEngine["游戏引擎"]
        D["渲染系统"]
        E["物理系统"]
        F["输入系统"]
        G["音效系统"]
    end
    
    subgraph DataLayer["数据层"]
        H["英雄数据"]
        I["技能数据"]
        J["游戏状态"]
    end
    
    A --> B
    B --> C
    C --> D
    C --> E
    C --> F
    C --> G
    D --> H
    E --> I
    F --> J
```

## 2. 技术说明
- **前端框架**: React 18 + TypeScript + Vite
- **样式方案**: Tailwind CSS 3
- **状态管理**: Zustand
- **游戏渲染**: HTML5 Canvas + requestAnimationFrame
- **动画库**: CSS Animations + JavaScript动画
- **后端服务**: 无(纯前端游戏)

## 3. 路由定义
| 路由 | 用途 |
|-------|------|
| / | 英雄选择页面 |
| /battle | 对战页面 |
| /result | 结算页面 |

## 4. 核心模块设计

### 4.1 游戏引擎模块
```typescript
interface GameEngine {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  heroes: Hero[];
  update(): void;
  render(): void;
  gameLoop(): void;
}
```

### 4.2 英雄模块
```typescript
interface Hero {
  id: string;
  name: string;
  type: 'warrior' | 'assassin' | 'mage';
  maxHp: number;
  currentHp: number;
  attack: number;
  defense: number;
  speed: number;
  position: { x: number; y: number };
  skills: Skill[];
  state: 'idle' | 'moving' | 'attacking' | 'casting' | 'dead';
}

interface Skill {
  id: string;
  name: string;
  damage: number;
  cooldown: number;
  currentCooldown: number;
  range: number;
  type: 'damage' | 'buff' | 'control';
}
```

### 4.3 战斗系统
```typescript
interface BattleSystem {
  player1: Hero;
  player2: Hero;
  checkCollision(): boolean;
  calculateDamage(attacker: Hero, defender: Hero): number;
  applySkill(hero: Hero, skill: Skill, target: Hero): void;
  checkWinCondition(): Hero | null;
}
```

## 5. 数据模型

### 5.1 英雄数据
```typescript
const heroesData: Hero[] = [
  {
    id: 'libai',
    name: '剑圣·李白',
    type: 'assassin',
    maxHp: 1000,
    currentHp: 1000,
    attack: 120,
    defense: 50,
    speed: 8,
    skills: [
      { id: 's1', name: '神来之剑', damage: 200, cooldown: 5, range: 150, type: 'damage' },
      { id: 's2', name: '青莲剑歌', damage: 300, cooldown: 8, range: 200, type: 'damage' },
      { id: 'ult', name: '将进酒', damage: 0, cooldown: 15, range: 0, type: 'buff' }
    ]
  },
  {
    id: 'lvbu',
    name: '战神·吕布',
    type: 'warrior',
    maxHp: 1500,
    currentHp: 1500,
    attack: 100,
    defense: 80,
    speed: 5,
    skills: [
      { id: 's1', name: '方天画斩', damage: 180, cooldown: 4, range: 180, type: 'damage' },
      { id: 's2', name: '贪狼之握', damage: 100, cooldown: 6, range: 150, type: 'control' },
      { id: 'ult', name: '魔神降世', damage: 0, cooldown: 12, range: 0, type: 'buff' }
    ]
  },
  {
    id: 'diaochan',
    name: '法师·貂蝉',
    type: 'mage',
    maxHp: 800,
    currentHp: 800,
    attack: 80,
    defense: 30,
    speed: 6,
    skills: [
      { id: 's1', name: '落·红雨', damage: 250, cooldown: 3, range: 300, type: 'damage' },
      { id: 's2', name: '缘·心结', damage: 150, cooldown: 5, range: 200, type: 'damage' },
      { id: 'ult', name: '绽·风华', damage: 0, cooldown: 10, range: 0, type: 'buff' }
    ]
  }
];
```

### 5.2 游戏状态
```typescript
interface GameState {
  currentScreen: 'select' | 'battle' | 'result';
  selectedHero: Hero | null;
  enemyHero: Hero | null;
  battleResult: 'win' | 'lose' | null;
  battleStats: {
    damageDealt: number;
    skillsUsed: number;
    battleTime: number;
  };
}
```

## 6. 项目结构
```
src/
├── components/
│   ├── HeroCard.tsx          # 英雄卡片组件
│   ├── HeroDetail.tsx        # 英雄详情组件
│   ├── HealthBar.tsx         # 血量条组件
│   ├── SkillButton.tsx       # 技能按钮组件
│   └── BattleStats.tsx       # 战斗数据组件
├── pages/
│   ├── HeroSelect.tsx        # 英雄选择页面
│   ├── Battle.tsx            # 对战页面
│   └── Result.tsx            # 结算页面
├── game/
│   ├── GameEngine.ts         # 游戏引擎核心
│   ├── Hero.ts               # 英雄类
│   ├── BattleSystem.ts       # 战斗系统
│   ├── InputHandler.ts       # 输入处理
│   └── Renderer.ts           # 渲染器
├── data/
│   └── heroes.ts             # 英雄数据
├── hooks/
│   └── useGameLoop.ts        # 游戏循环Hook
├── store/
│   └── gameStore.ts          # Zustand状态管理
├── utils/
│   └── helpers.ts            # 工具函数
├── App.tsx
└── main.tsx
```

## 7. 性能优化策略
1. **Canvas渲染优化**: 使用离屏Canvas进行预渲染
2. **碰撞检测优化**: 使用空间分区减少检测次数
3. **动画优化**: 使用requestAnimationFrame保证60fps
4. **资源预加载**: 游戏开始前预加载所有资源
5. **状态更新优化**: 使用Zustand的浅比较避免不必要的重渲染

## 8. 关键实现细节

### 8.1 游戏循环
```typescript
const gameLoop = (timestamp: number) => {
  const deltaTime = timestamp - lastTime;
  lastTime = timestamp;
  
  update(deltaTime);
  render();
  
  requestAnimationFrame(gameLoop);
};
```

### 8.2 碰撞检测
```typescript
const checkCollision = (hero1: Hero, hero2: Hero): boolean => {
  const dx = hero1.position.x - hero2.position.x;
  const dy = hero1.position.y - hero2.position.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  return distance < (hero1.range + hero2.range);
};
```

### 8.3 技能冷却系统
```typescript
const updateCooldowns = (hero: Hero, deltaTime: number) => {
  hero.skills.forEach(skill => {
    if (skill.currentCooldown > 0) {
      skill.currentCooldown = Math.max(0, skill.currentCooldown - deltaTime / 1000);
    }
  });
};
```
