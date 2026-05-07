export interface Skill {
  id: string;
  name: string;
  damage: number;
  cooldown: number;
  currentCooldown: number;
  range: number;
  type: 'damage' | 'buff' | 'control';
  description: string;
  icon: string;
}

export interface Hero {
  id: string;
  name: string;
  title: string;
  type: 'warrior' | 'assassin' | 'mage';
  maxHp: number;
  currentHp: number;
  attack: number;
  defense: number;
  speed: number;
  skills: Skill[];
  color: string;
  avatar: string;
}

export const heroesData: Hero[] = [
  {
    id: 'libai',
    name: '李白',
    title: '剑圣',
    type: 'assassin',
    maxHp: 1000,
    currentHp: 1000,
    attack: 120,
    defense: 50,
    speed: 8,
    color: '#00D9FF',
    avatar: '🗡️',
    skills: [
      {
        id: 's1',
        name: '神来之剑',
        damage: 200,
        cooldown: 5,
        currentCooldown: 0,
        range: 150,
        type: 'damage',
        description: '向前突进并造成伤害',
        icon: '⚔️'
      },
      {
        id: 's2',
        name: '青莲剑歌',
        damage: 300,
        cooldown: 8,
        currentCooldown: 0,
        range: 200,
        type: 'damage',
        description: '释放剑气，范围伤害',
        icon: '🌀'
      },
      {
        id: 'ult',
        name: '将进酒',
        damage: 0,
        cooldown: 15,
        currentCooldown: 0,
        range: 0,
        type: 'buff',
        description: '短暂无敌并回复生命',
        icon: '🍶'
      }
    ]
  },
  {
    id: 'lvbu',
    name: '吕布',
    title: '战神',
    type: 'warrior',
    maxHp: 1500,
    currentHp: 1500,
    attack: 100,
    defense: 80,
    speed: 5,
    color: '#E94560',
    avatar: '🔱',
    skills: [
      {
        id: 's1',
        name: '方天画斩',
        damage: 180,
        cooldown: 4,
        currentCooldown: 0,
        range: 180,
        type: 'damage',
        description: '横扫攻击，造成范围伤害',
        icon: '⚔️'
      },
      {
        id: 's2',
        name: '贪狼之握',
        damage: 100,
        cooldown: 6,
        currentCooldown: 0,
        range: 150,
        type: 'control',
        description: '减速敌人并造成伤害',
        icon: '🐺'
      },
      {
        id: 'ult',
        name: '魔神降世',
        damage: 0,
        cooldown: 12,
        currentCooldown: 0,
        range: 0,
        type: 'buff',
        description: '大幅提升攻击力',
        icon: '👹'
      }
    ]
  },
  {
    id: 'diaochan',
    name: '貂蝉',
    title: '法师',
    type: 'mage',
    maxHp: 800,
    currentHp: 800,
    attack: 80,
    defense: 30,
    speed: 6,
    color: '#7B2CBF',
    avatar: '💃',
    skills: [
      {
        id: 's1',
        name: '落·红雨',
        damage: 250,
        cooldown: 3,
        currentCooldown: 0,
        range: 300,
        type: 'damage',
        description: '远程法球攻击',
        icon: '🌸'
      },
      {
        id: 's2',
        name: '缘·心结',
        damage: 150,
        cooldown: 5,
        currentCooldown: 0,
        range: 200,
        type: 'damage',
        description: '位移并造成伤害',
        icon: '💫'
      },
      {
        id: 'ult',
        name: '绽·风华',
        damage: 0,
        cooldown: 10,
        currentCooldown: 0,
        range: 0,
        type: 'buff',
        description: '持续回复生命值',
        icon: '🌺'
      }
    ]
  }
];

export const getTypeName = (type: Hero['type']): string => {
  const typeNames: Record<Hero['type'], string> = {
    warrior: '战士',
    assassin: '刺客',
    mage: '法师'
  };
  return typeNames[type];
};

export const getTypeColor = (type: Hero['type']): string => {
  const typeColors: Record<Hero['type'], string> = {
    warrior: '#E94560',
    assassin: '#00D9FF',
    mage: '#7B2CBF'
  };
  return typeColors[type];
};
