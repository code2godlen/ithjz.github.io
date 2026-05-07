import { Hero } from '../data/heroes';

export interface GameState {
  player: Hero;
  enemy: Hero;
  playerPos: { x: number; y: number };
  enemyPos: { x: number; y: number };
  playerHp: number;
  enemyHp: number;
  playerCooldowns: number[];
  enemyCooldowns: number[];
  isInvincible: boolean;
  isBuffed: boolean;
  enemySlowdown: boolean;
}

export interface Effect {
  type: 'damage' | 'skill' | 'buff';
  x: number;
  y: number;
  color: string;
  startTime: number;
  duration: number;
  text?: string;
}

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private animationId: number | null = null;
  private lastTime: number = 0;
  private effects: Effect[] = [];
  private onStateChange: (state: Partial<GameState>) => void;
  private onBattleEnd: (result: 'win' | 'lose') => void;
  
  public state: GameState;
  public keys: Set<string> = new Set();
  
  constructor(
    canvas: HTMLCanvasElement,
    player: Hero,
    enemy: Hero,
    onStateChange: (state: Partial<GameState>) => void,
    onBattleEnd: (result: 'win' | 'lose') => void
  ) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.onStateChange = onStateChange;
    this.onBattleEnd = onBattleEnd;
    
    this.state = {
      player: JSON.parse(JSON.stringify(player)),
      enemy: JSON.parse(JSON.stringify(enemy)),
      playerPos: { x: 150, y: 300 },
      enemyPos: { x: 650, y: 300 },
      playerHp: player.maxHp,
      enemyHp: enemy.maxHp,
      playerCooldowns: [0, 0, 0],
      enemyCooldowns: [0, 0, 0],
      isInvincible: false,
      isBuffed: false,
      enemySlowdown: false
    };
    
    this.setupInput();
  }
  
  private setupInput(): void {
    window.addEventListener('keydown', (e) => {
      this.keys.add(e.key.toLowerCase());
    });
    
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.key.toLowerCase());
    });
  }
  
  start(): void {
    this.lastTime = performance.now();
    this.gameLoop(this.lastTime);
  }
  
  stop(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }
  
  private gameLoop = (timestamp: number): void => {
    const deltaTime = (timestamp - this.lastTime) / 1000;
    this.lastTime = timestamp;
    
    this.update(deltaTime);
    this.render();
    
    if (this.state.playerHp > 0 && this.state.enemyHp > 0) {
      this.animationId = requestAnimationFrame(this.gameLoop);
    } else {
      const result = this.state.playerHp > 0 ? 'win' : 'lose';
      this.onBattleEnd(result);
    }
  };
  
  private update(deltaTime: number): void {
    this.updatePlayerMovement(deltaTime);
    this.updateEnemyAI(deltaTime);
    this.updateCooldowns(deltaTime);
    this.updateEffects(deltaTime);
    this.checkSkillInput();
    
    this.onStateChange({
      playerPos: this.state.playerPos,
      enemyPos: this.state.enemyPos,
      playerHp: this.state.playerHp,
      enemyHp: this.state.enemyHp,
      playerCooldowns: this.state.playerCooldowns,
      enemyCooldowns: this.state.enemyCooldowns,
      isInvincible: this.state.isInvincible,
      isBuffed: this.state.isBuffed,
      enemySlowdown: this.state.enemySlowdown
    });
  }
  
  private updatePlayerMovement(deltaTime: number): void {
    const speed = this.state.player.speed * 60;
    let newX = this.state.playerPos.x;
    let newY = this.state.playerPos.y;
    
    if (this.keys.has('w') || this.keys.has('arrowup')) {
      newY -= speed * deltaTime;
    }
    if (this.keys.has('s') || this.keys.has('arrowdown')) {
      newY += speed * deltaTime;
    }
    if (this.keys.has('a') || this.keys.has('arrowleft')) {
      newX -= speed * deltaTime;
    }
    if (this.keys.has('d') || this.keys.has('arrowright')) {
      newX += speed * deltaTime;
    }
    
    this.state.playerPos.x = Math.max(50, Math.min(this.canvas.width - 50, newX));
    this.state.playerPos.y = Math.max(80, Math.min(this.canvas.height - 80, newY));
  }
  
  private updateEnemyAI(deltaTime: number): void {
    const speed = this.state.enemySlowdown 
      ? this.state.enemy.speed * 30 
      : this.state.enemy.speed * 50;
    
    const dx = this.state.playerPos.x - this.state.enemyPos.x;
    const dy = this.state.playerPos.y - this.state.enemyPos.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance > 100) {
      this.state.enemyPos.x += (dx / distance) * speed * deltaTime;
      this.state.enemyPos.y += (dy / distance) * speed * deltaTime;
    }
    
    this.state.enemyPos.x = Math.max(50, Math.min(this.canvas.width - 50, this.state.enemyPos.x));
    this.state.enemyPos.y = Math.max(80, Math.min(this.canvas.height - 80, this.state.enemyPos.y));
    
    if (distance < 150 && Math.random() < 0.02) {
      this.enemyUseSkill();
    }
  }
  
  private enemyUseSkill(): void {
    const availableSkills = this.state.enemy.skills.filter((_, i) => 
      this.state.enemyCooldowns[i] <= 0
    );
    
    if (availableSkills.length === 0) return;
    
    const skillIndex = this.state.enemy.skills.indexOf(
      availableSkills[Math.floor(Math.random() * availableSkills.length)]
    );
    const skill = this.state.enemy.skills[skillIndex];
    
    this.state.enemyCooldowns[skillIndex] = skill.cooldown;
    
    if (skill.type === 'damage') {
      const damage = this.calculateDamage(skill.damage, this.state.enemy, this.state.player);
      if (!this.state.isInvincible) {
        this.state.playerHp -= damage;
        this.addEffect('damage', this.state.playerPos.x, this.state.playerPos.y, '#FF0000', `-${damage}`);
      }
    } else if (skill.type === 'buff') {
      this.addEffect('buff', this.state.enemyPos.x, this.state.enemyPos.y, '#FFD700', 'BUFF!');
    }
  }
  
  private updateCooldowns(deltaTime: number): void {
    this.state.playerCooldowns = this.state.playerCooldowns.map(cd => 
      Math.max(0, cd - deltaTime)
    );
    this.state.enemyCooldowns = this.state.enemyCooldowns.map(cd => 
      Math.max(0, cd - deltaTime)
    );
  }
  
  private updateEffects(deltaTime: number): void {
    this.effects = this.effects.filter(e => 
      performance.now() - e.startTime < e.duration
    );
  }
  
  private checkSkillInput(): void {
    if (this.keys.has('j')) {
      this.useSkill(0);
      this.keys.delete('j');
    }
    if (this.keys.has('k')) {
      this.useSkill(1);
      this.keys.delete('k');
    }
    if (this.keys.has('l')) {
      this.useSkill(2);
      this.keys.delete('l');
    }
    if (this.keys.has(' ')) {
      this.normalAttack();
      this.keys.delete(' ');
    }
  }
  
  normalAttack(): void {
    const distance = this.getDistance(this.state.playerPos, this.state.enemyPos);
    
    if (distance < 100) {
      const damage = this.calculateDamage(
        this.state.player.attack, 
        this.state.player, 
        this.state.enemy
      );
      this.state.enemyHp -= damage;
      this.addEffect('damage', this.state.enemyPos.x, this.state.enemyPos.y, '#FFD700', `-${damage}`);
    }
  }
  
  useSkill(index: number): void {
    if (this.state.playerCooldowns[index] > 0) return;
    
    const skill = this.state.player.skills[index];
    this.state.playerCooldowns[index] = skill.cooldown;
    
    const distance = this.getDistance(this.state.playerPos, this.state.enemyPos);
    
    if (skill.type === 'damage') {
      if (distance <= skill.range + 50) {
        const damage = this.calculateDamage(skill.damage, this.state.player, this.state.enemy);
        this.state.enemyHp -= damage;
        this.addEffect('skill', this.state.enemyPos.x, this.state.enemyPos.y, this.state.player.color, `${skill.name}! -${damage}`);
      }
    } else if (skill.type === 'control') {
      if (distance <= skill.range + 50) {
        const damage = this.calculateDamage(skill.damage, this.state.player, this.state.enemy);
        this.state.enemyHp -= damage;
        this.state.enemySlowdown = true;
        this.addEffect('skill', this.state.enemyPos.x, this.state.enemyPos.y, '#00FFFF', '减速!');
        setTimeout(() => this.state.enemySlowdown = false, 3000);
      }
    } else if (skill.type === 'buff') {
      if (skill.id === 'ult') {
        if (this.state.player.id === 'libai') {
          this.state.isInvincible = true;
          this.addEffect('buff', this.state.playerPos.x, this.state.playerPos.y, '#FFD700', '无敌!');
          setTimeout(() => this.state.isInvincible = false, 2000);
        } else if (this.state.player.id === 'lvbu') {
          this.state.isBuffed = true;
          this.state.player.attack *= 1.5;
          this.addEffect('buff', this.state.playerPos.x, this.state.playerPos.y, '#E94560', '攻击UP!');
          setTimeout(() => {
            this.state.isBuffed = false;
            this.state.player.attack /= 1.5;
          }, 5000);
        } else if (this.state.player.id === 'diaochan') {
          const healAmount = this.state.player.maxHp * 0.3;
          this.state.playerHp = Math.min(this.state.player.maxHp, this.state.playerHp + healAmount);
          this.addEffect('buff', this.state.playerPos.x, this.state.playerPos.y, '#7B2CBF', `+${Math.floor(healAmount)}`);
        }
      }
    }
  }
  
  private calculateDamage(baseDamage: number, attacker: Hero, defender: Hero): number {
    const attackMultiplier = this.state.isBuffed ? 1.5 : 1;
    const damage = Math.max(10, (baseDamage + attacker.attack * 0.5) * attackMultiplier - defender.defense * 0.3);
    return Math.floor(damage);
  }
  
  private getDistance(pos1: { x: number; y: number }, pos2: { x: number; y: number }): number {
    const dx = pos1.x - pos2.x;
    const dy = pos1.y - pos2.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
  
  private addEffect(type: Effect['type'], x: number, y: number, color: string, text?: string): void {
    this.effects.push({
      type,
      x,
      y,
      color,
      startTime: performance.now(),
      duration: 800,
      text
    });
  }
  
  private render(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.renderBackground();
    this.renderHero(
      this.state.playerPos.x, 
      this.state.playerPos.y, 
      this.state.player, 
      this.state.playerHp,
      true
    );
    this.renderHero(
      this.state.enemyPos.x, 
      this.state.enemyPos.y, 
      this.state.enemy, 
      this.state.enemyHp,
      false
    );
    this.renderEffects();
  }
  
  private renderBackground(): void {
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
    gradient.addColorStop(0, '#1A1A2E');
    gradient.addColorStop(1, '#16213E');
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.ctx.strokeStyle = 'rgba(255, 215, 0, 0.1)';
    this.ctx.lineWidth = 1;
    for (let i = 0; i < this.canvas.width; i += 50) {
      this.ctx.beginPath();
      this.ctx.moveTo(i, 0);
      this.ctx.lineTo(i, this.canvas.height);
      this.ctx.stroke();
    }
    for (let i = 0; i < this.canvas.height; i += 50) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, i);
      this.ctx.lineTo(this.canvas.width, i);
      this.ctx.stroke();
    }
    
    this.ctx.strokeStyle = 'rgba(255, 215, 0, 0.3)';
    this.ctx.lineWidth = 3;
    this.ctx.strokeRect(20, 20, this.canvas.width - 40, this.canvas.height - 40);
  }
  
  private renderHero(x: number, y: number, hero: Hero, hp: number, isPlayer: boolean): void {
    const size = 60;
    
    this.ctx.save();
    
    if (this.state.isInvincible && isPlayer) {
      this.ctx.shadowColor = '#FFD700';
      this.ctx.shadowBlur = 30;
    }
    
    this.ctx.beginPath();
    this.ctx.arc(x, y, size, 0, Math.PI * 2);
    this.ctx.fillStyle = hero.color;
    this.ctx.globalAlpha = 0.3;
    this.ctx.fill();
    this.ctx.globalAlpha = 1;
    
    this.ctx.strokeStyle = hero.color;
    this.ctx.lineWidth = 3;
    this.ctx.stroke();
    
    this.ctx.font = '40px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(hero.avatar, x, y);
    
    this.ctx.restore();
    
    const hpBarWidth = 80;
    const hpBarHeight = 8;
    const hpBarY = y - size - 20;
    
    this.ctx.fillStyle = '#333';
    this.ctx.fillRect(x - hpBarWidth / 2, hpBarY, hpBarWidth, hpBarHeight);
    
    const hpPercent = hp / hero.maxHp;
    const hpColor = hpPercent > 0.5 ? '#4CAF50' : hpPercent > 0.25 ? '#FFC107' : '#F44336';
    this.ctx.fillStyle = hpColor;
    this.ctx.fillRect(x - hpBarWidth / 2, hpBarY, hpBarWidth * hpPercent, hpBarHeight);
    
    this.ctx.font = 'bold 12px Arial';
    this.ctx.fillStyle = '#FFF';
    this.ctx.textAlign = 'center';
    this.ctx.fillText(`${Math.floor(hp)}/${hero.maxHp}`, x, hpBarY - 8);
    
    this.ctx.font = 'bold 14px Arial';
    this.ctx.fillStyle = hero.color;
    this.ctx.fillText(hero.name, x, y + size + 20);
  }
  
  private renderEffects(): void {
    const now = performance.now();
    
    this.effects.forEach(effect => {
      const elapsed = now - effect.startTime;
      const progress = elapsed / effect.duration;
      const alpha = 1 - progress;
      const offsetY = -progress * 50;
      
      this.ctx.save();
      this.ctx.globalAlpha = alpha;
      this.ctx.font = 'bold 24px Arial';
      this.ctx.fillStyle = effect.color;
      this.ctx.textAlign = 'center';
      this.ctx.shadowColor = effect.color;
      this.ctx.shadowBlur = 10;
      
      if (effect.text) {
        this.ctx.fillText(effect.text, effect.x, effect.y + offsetY);
      }
      
      this.ctx.restore();
    });
  }
}
