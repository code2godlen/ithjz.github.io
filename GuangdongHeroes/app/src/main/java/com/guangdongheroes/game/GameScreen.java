package com.guangdongheroes.game;

import com.badlogic.gdx.Gdx;
import com.badlogic.gdx.Screen;
import com.badlogic.gdx.graphics.Color;
import com.badlogic.gdx.graphics.g2d.SpriteBatch;
import com.badlogic.gdx.graphics.glutils.ShapeRenderer;
import com.badlogic.gdx.utils.TimeUtils;
import com.guangdongheroes.entity.Hero;

public class GameScreen implements Screen {
    private GuangdongHeroesGame game;
    private Hero player1;
    private Hero player2;
    private ShapeRenderer shapeRenderer;
    private SpriteBatch batch;
    
    private boolean gameOver = false;
    private String winner = "";
    private float gameOverTimer = 0;
    
    public GameScreen(GuangdongHeroesGame game, Hero player1, Hero player2) {
        this.game = game;
        this.player1 = player1;
        this.player2 = player2;
        this.shapeRenderer = new ShapeRenderer();
        this.batch = new SpriteBatch();
        
        player1.position.x = 200;
        player2.position.x = GuangdongHeroesGame.SCREEN_WIDTH - 200 - Hero.WIDTH;
        player2.isFacingRight = false;
    }
    
    @Override
    public void show() {
    }
    
    @Override
    public void render(float delta) {
        delta = Math.min(delta, 0.05f);
        
        Gdx.gl.glClearColor(0.2f, 0.3f, 0.5f, 1);
        Gdx.gl.glClear(Gdx.gl.GL_COLOR_BUFFER_BIT);
        
        batch.begin();
        
        shapeRenderer.begin(ShapeRenderer.ShapeType.Filled);
        shapeRenderer.setColor(0.4f, 0.6f, 0.3f, 1);
        shapeRenderer.rect(0, GuangdongHeroesGame.GROUND_Y, GuangdongHeroesGame.SCREEN_WIDTH, GuangdongHeroesGame.GROUND_Y);
        shapeRenderer.setColor(0.3f, 0.5f, 0.2f, 1);
        shapeRenderer.rect(0, GuangdongHeroesGame.GROUND_Y, GuangdongHeroesGame.SCREEN_WIDTH, 10);
        shapeRenderer.end();
        
        if (!gameOver) {
            handleInput();
            
            player1.update(delta);
            if (player2 != null) player2.update(delta);
            
            updatePhysics(player1, delta);
            if (player2 != null) updatePhysics(player2, delta);
            
            checkCombat(player1, player2);
            
            if (player2 != null && checkGameOver()) {
                gameOver = true;
                if (player1.currentHp > 0) {
                    winner = player1.name + " 获胜!";
                } else {
                    winner = player2.name + " 获胜!";
                }
            }
        } else {
            gameOverTimer += delta;
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.ENTER)) {
                game.setScreen(new MainMenuScreen(game));
            }
            if (gameOverTimer > 5f) {
                game.setScreen(new MainMenuScreen(game));
            }
        }
        
        batch.begin();
        
        drawHealthBar(50, GuangdongHeroesGame.SCREEN_HEIGHT - 50, 
                     GuangdongHeroesGame.SCREEN_WIDTH/2f - 80, 30, 
                     player1, Color.BLUE);
        
        if (player2 != null) {
            drawHealthBar(GuangdongHeroesGame.SCREEN_WIDTH/2f + 50, GuangdongHeroesGame.SCREEN_HEIGHT - 50,
                         GuangdongHeroesGame.SCREEN_WIDTH/2f - 80, 30,
                         player2, Color.RED);
        }
        
        drawHero(player1, Color.BLUE);
        if (player2 != null) drawHero(player2, Color.RED);
        
        if (gameOver) {
            shapeRenderer.begin(ShapeRenderer.ShapeType.Filled);
            shapeRenderer.setColor(0, 0, 0, 0.7f);
            shapeRenderer.rect(0, 0, GuangdongHeroesGame.SCREEN_WIDTH, GuangdongHeroesGame.SCREEN_HEIGHT);
            shapeRenderer.end();
            
            game.titleFont.setColor(Color.GOLD);
            game.titleFont.draw(batch, "游戏结束", GuangdongHeroesGame.SCREEN_WIDTH/2f - 100, GuangdongHeroesGame.SCREEN_HEIGHT/2f + 50);
            
            game.font.setColor(Color.WHITE);
            game.font.draw(batch, winner, GuangdongHeroesGame.SCREEN_WIDTH/2f - 60, GuangdongHeroesGame.SCREEN_HEIGHT/2f - 20);
            
            game.font.setColor(Color.LIGHT_GRAY);
            game.font.draw(batch, "按 Enter 返回主菜单", GuangdongHeroesGame.SCREEN_WIDTH/2f - 100, GuangdongHeroesGame.SCREEN_HEIGHT/2f - 60);
        }
        
        game.font.setColor(Color.WHITE);
        game.font.draw(batch, player1.name + " HP:" + player1.currentHp, 50, GuangdongHeroesGame.SCREEN_HEIGHT - 20);
        if (player2 != null) {
            game.font.draw(batch, player2.name + " HP:" + player2.currentHp, GuangdongHeroesGame.SCREEN_WIDTH - 250, GuangdongHeroesGame.SCREEN_HEIGHT - 20);
        }
        
        if (!gameOver) {
            game.font.setColor(Color.LIGHT_GRAY);
            game.font.draw(batch, "玩家1: A/D移动 W跳跃 J攻击 K技能1 L技能2", 50, 30);
            if (player2 != null) {
                game.font.draw(batch, "玩家2: ←/→移动 ↑跳跃 1攻击 2技能1 3技能2", GuangdongHeroesGame.SCREEN_WIDTH - 450, 30);
            }
            game.font.draw(batch, "ESC 返回", GuangdongHeroesGame.SCREEN_WIDTH/2f - 50, 30);
        }
        
        batch.end();
    }
    
    private void drawHealthBar(float x, float y, float width, float height, Hero hero, Color borderColor) {
        shapeRenderer.begin(ShapeRenderer.ShapeType.Filled);
        shapeRenderer.setColor(Color.DARK_GRAY);
        shapeRenderer.rect(x, y, width, height);
        
        float healthPercent = (float)hero.currentHp / hero.maxHp;
        Color healthColor;
        if (healthPercent > 0.6f) {
            healthColor = Color.GREEN;
        } else if (healthPercent > 0.3f) {
            healthColor = Color.ORANGE;
        } else {
            healthColor = Color.RED;
        }
        shapeRenderer.setColor(healthColor);
        shapeRenderer.rect(x, y, width * healthPercent, height);
        shapeRenderer.end();
        
        shapeRenderer.begin(ShapeRenderer.ShapeType.Line);
        shapeRenderer.setColor(borderColor);
        shapeRenderer.rect(x, y, width, height);
        shapeRenderer.end();
    }
    
    private void drawHero(Hero hero, Color playerColor) {
        float x = hero.position.x;
        float y = hero.position.y;
        
        shapeRenderer.begin(ShapeRenderer.ShapeType.Filled);
        
        if (hero.isHit && ((int)(hero.hitTimer * 20) % 2 == 0)) {
            shapeRenderer.setColor(Color.WHITE);
        } else if (hero.isAttacking) {
            shapeRenderer.setColor(Color.ORANGE);
        } else if (hero.isUsingSkill1) {
            shapeRenderer.setColor(Color.YELLOW);
        } else if (hero.isUsingSkill2) {
            shapeRenderer.setColor(Color.RED);
        } else {
            shapeRenderer.setColor(hero.color);
        }
        shapeRenderer.rect(x, y, Hero.WIDTH, Hero.HEIGHT);
        
        shapeRenderer.setColor(playerColor);
        shapeRenderer.rect(x - 5, y + Hero.HEIGHT - 5, Hero.WIDTH + 10, 10);
        shapeRenderer.end();
        
        shapeRenderer.begin(ShapeRenderer.ShapeType.Line);
        shapeRenderer.setColor(Color.BLACK);
        shapeRenderer.rect(x, y, Hero.WIDTH, Hero.HEIGHT);
        shapeRenderer.end();
        
        if (hero.isAttacking) {
            shapeRenderer.begin(ShapeRenderer.ShapeType.Filled);
            shapeRenderer.setColor(Color.RED);
            float attackX = hero.isFacingRight ? x + Hero.WIDTH : x - hero.getAttackRange() + Hero.WIDTH;
            shapeRenderer.rect(attackX, y + Hero.HEIGHT/4, hero.getAttackRange() - Hero.WIDTH, Hero.HEIGHT/2);
            shapeRenderer.end();
        }
        
        if (hero.isUsingSkill1 || hero.isUsingSkill2) {
            shapeRenderer.begin(ShapeRenderer.ShapeType.Filled);
            shapeRenderer.setColor(Color.CYAN);
            float skillX = hero.isFacingRight ? x + Hero.WIDTH : x - Hero.WIDTH * 2;
            shapeRenderer.circle(skillX + Hero.WIDTH, y + Hero.HEIGHT/2, Hero.WIDTH * (hero.isUsingSkill2 ? 1.5f : 1.2f));
            shapeRenderer.end();
        }
        
        batch.begin();
        game.font.setColor(Color.WHITE);
        String charDisplay = hero.name.substring(0, 1);
        game.font.draw(batch, charDisplay, x + Hero.WIDTH/2f - 15, y + Hero.HEIGHT/2f + 10);
        batch.end();
    }
    
    private void updatePhysics(Hero hero, float delta) {
        hero.velocity.y += GuangdongHeroesGame.GRAVITY * delta;
        
        hero.position.x += hero.velocity.x * delta;
        hero.position.y += hero.velocity.y * delta;
        
        if (hero.position.y <= GuangdongHeroesGame.GROUND_Y) {
            hero.position.y = GuangdongHeroesGame.GROUND_Y;
            hero.velocity.y = 0;
            hero.isGrounded = true;
        }
        
        if (hero.position.x < 0) {
            hero.position.x = 0;
        }
        if (hero.position.x > GuangdongHeroesGame.SCREEN_WIDTH - Hero.WIDTH) {
            hero.position.x = GuangdongHeroesGame.SCREEN_WIDTH - Hero.WIDTH;
        }
    }
    
    private void checkCombat(Hero attacker, Hero defender) {
        if (!attacker.isAttacking && !attacker.isUsingSkill1 && !attacker.isUsingSkill2) return;
        if (attacker.attackTimer <= 0 && attacker.skillTimer <= 0) return;
        
        float attackerCenter = attacker.position.x + Hero.WIDTH/2;
        float defenderCenter = defender.position.x + Hero.WIDTH/2;
        float distance = Math.abs(attackerCenter - defenderCenter);
        
        if (distance < attacker.getAttackRange()) {
            float damage = attacker.getAttackDamage();
            defender.takeDamage(damage);
            attacker.isAttacking = false;
            attacker.isUsingSkill1 = false;
            attacker.isUsingSkill2 = false;
        }
    }
    
    private boolean checkGameOver() {
        return !player1.isAlive() || (player2 != null && !player2.isAlive());
    }
    
    private void handleInput() {
        if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.ESCAPE)) {
            game.setScreen(new MainMenuScreen(game));
            return;
        }
        
        if (Gdx.input.isKeyPressed(com.badlogic.gdx.Input.Keys.A)) {
            player1.moveLeft();
        } else if (Gdx.input.isKeyPressed(com.badlogic.gdx.Input.Keys.D)) {
            player1.moveRight();
        } else {
            player1.stopMoving();
        }
        
        if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.W)) {
            player1.jump();
        }
        
        if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.J)) {
            player1.attack();
        }
        
        if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.K)) {
            player1.useSkill1();
        }
        
        if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.L)) {
            player1.useSkill2();
        }
        
        if (player2 != null) {
            if (Gdx.input.isKeyPressed(com.badlogic.gdx.Input.Keys.LEFT)) {
                player2.moveLeft();
            } else if (Gdx.input.isKeyPressed(com.badlogic.gdx.Input.Keys.RIGHT)) {
                player2.moveRight();
            } else {
                player2.stopMoving();
            }
            
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.UP)) {
                player2.jump();
            }
            
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.NUM_1)) {
                player2.attack();
            }
            
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.NUM_2)) {
                player2.useSkill1();
            }
            
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.NUM_3)) {
                player2.useSkill2();
            }
        }
    }
    
    @Override
    public void resize(int width, int height) {
    }
    
    @Override
    public void pause() {
    }
    
    @Override
    public void resume() {
    }
    
    @Override
    public void hide() {
    }
    
    @Override
    public void dispose() {
        shapeRenderer.dispose();
        batch.dispose();
    }
}
