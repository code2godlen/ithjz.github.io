package com.guangdongheroes.game;

import com.badlogic.gdx.Gdx;
import com.badlogic.gdx.Screen;
import com.badlogic.gdx.graphics.Color;
import com.badlogic.gdx.graphics.g2d.SpriteBatch;
import com.badlogic.gdx.graphics.glutils.ShapeRenderer;
import com.guangdongheroes.entity.Hero;
import com.guangdongheroes.entity.HeroFactory;

public class HeroGalleryScreen implements Screen {
    private GuangdongHeroesGame game;
    private ShapeRenderer shapeRenderer;
    private SpriteBatch batch;
    
    private int selectedIndex = 0;
    private String[] heroNames;
    private Hero currentHero;
    
    public HeroGalleryScreen(GuangdongHeroesGame game) {
        this.game = game;
        this.heroNames = HeroFactory.getAllHeroNames();
        this.currentHero = HeroFactory.createHeroByName(heroNames[0]);
        this.shapeRenderer = new ShapeRenderer();
        this.batch = new SpriteBatch();
    }
    
    @Override
    public void show() {
    }
    
    @Override
    public void render(float delta) {
        Gdx.gl.glClearColor(0.05f, 0.05f, 0.1f, 1);
        Gdx.gl.glClear(Gdx.gl.GL_COLOR_BUFFER_BIT);
        
        batch.begin();
        
        game.titleFont.setColor(Color.GOLD);
        game.titleFont.draw(batch, "角色图鉴", GuangdongHeroesGame.SCREEN_WIDTH/2f - 80, GuangdongHeroesGame.SCREEN_HEIGHT - 50);
        
        shapeRenderer.begin(ShapeRenderer.ShapeType.Filled);
        shapeRenderer.setColor(0.15f, 0.15f, 0.2f, 1);
        shapeRenderer.rect(50, GuangdongHeroesGame.SCREEN_HEIGHT - 600, 300, 500);
        shapeRenderer.rect(400, GuangdongHeroesGame.SCREEN_HEIGHT - 600, 800, 500);
        shapeRenderer.end();
        
        shapeRenderer.begin(ShapeRenderer.ShapeType.Line);
        shapeRenderer.setColor(Color.GOLD);
        shapeRenderer.rect(50, GuangdongHeroesGame.SCREEN_HEIGHT - 600, 300, 500);
        shapeRenderer.rect(400, GuangdongHeroesGame.SCREEN_HEIGHT - 600, 800, 500);
        shapeRenderer.end();
        
        float listY = GuangdongHeroesGame.SCREEN_HEIGHT - 120;
        for (int i = 0; i < heroNames.length; i++) {
            float y = listY - i * 70;
            
            if (i == selectedIndex) {
                shapeRenderer.begin(ShapeRenderer.ShapeType.Filled);
                shapeRenderer.setColor(0.3f, 0.3f, 0.4f, 1);
                shapeRenderer.rect(60, y - 30, 280, 60);
                shapeRenderer.end();
            }
            
            Hero hero = HeroFactory.createHeroByName(heroNames[i]);
            shapeRenderer.begin(ShapeRenderer.ShapeType.Filled);
            shapeRenderer.setColor(hero.color);
            shapeRenderer.rect(70, y - 15, 50, 50);
            shapeRenderer.end();
            
            batch.begin();
            game.font.setColor(Color.WHITE);
            game.font.draw(batch, heroNames[i], 130, y + 15);
            game.font.setColor(Color.LIGHT_GRAY);
            game.font.draw(batch, "HP:" + hero.maxHp + " 攻击:" + (int)hero.attackPower, 130, y - 5);
            batch.end();
        }
        
        batch.begin();
        game.font.setColor(currentHero.color);
        game.font.draw(batch, currentHero.name, 500, GuangdongHeroesGame.SCREEN_HEIGHT - 130);
        
        game.font.setColor(Color.WHITE);
        game.font.draw(batch, currentHero.description, 500, GuangdongHeroesGame.SCREEN_HEIGHT - 160);
        
        game.font.setColor(Color.LIGHT_GRAY);
        game.font.draw(batch, "生命值: " + currentHero.maxHp, 500, GuangdongHeroesGame.SCREEN_HEIGHT - 220);
        game.font.draw(batch, "攻击力: " + (int)currentHero.attackPower, 500, GuangdongHeroesGame.SCREEN_HEIGHT - 250);
        game.font.draw(batch, "防御力: " + (int)currentHero.defensePower, 500, GuangdongHeroesGame.SCREEN_HEIGHT - 280);
        game.font.draw(batch, "移动速度: " + (int)currentHero.moveSpeed, 500, GuangdongHeroesGame.SCREEN_HEIGHT - 310);
        
        game.font.setColor(Color.YELLOW);
        game.font.draw(batch, "技能1: " + currentHero.skill1Name + " (冷却:" + currentHero.skill1Cooldown + "秒)", 500, GuangdongHeroesGame.SCREEN_HEIGHT - 370);
        game.font.draw(batch, "技能2: " + currentHero.skill2Name + " (冷却:" + currentHero.skill2Cooldown + "秒)", 500, GuangdongHeroesGame.SCREEN_HEIGHT - 400);
        
        game.font.setColor(Color.CYAN);
        game.font.draw(batch, "按 ↑↓ 选择角色", GuangdongHeroesGame.SCREEN_WIDTH/2f - 80, GuangdongHeroesGame.SCREEN_HEIGHT - 500);
        game.font.setColor(Color.LIGHT_GRAY);
        game.font.draw(batch, "按 ESC 返回主菜单", GuangdongHeroesGame.SCREEN_WIDTH/2f - 90, GuangdongHeroesGame.SCREEN_HEIGHT - 530);
        
        batch.end();
        
        handleInput();
    }
    
    private void handleInput() {
        if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.UP)) {
            selectedIndex = (selectedIndex - 1 + heroNames.length) % heroNames.length;
            currentHero = HeroFactory.createHeroByName(heroNames[selectedIndex]);
        }
        if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.DOWN)) {
            selectedIndex = (selectedIndex + 1) % heroNames.length;
            currentHero = HeroFactory.createHeroByName(heroNames[selectedIndex]);
        }
        if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.ESCAPE)) {
            game.setScreen(new MainMenuScreen(game));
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
