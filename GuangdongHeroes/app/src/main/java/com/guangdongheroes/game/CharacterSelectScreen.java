package com.guangdongheroes.game;

import com.badlogic.gdx.Gdx;
import com.badlogic.gdx.Screen;
import com.badlogic.gdx.graphics.Color;
import com.badlogic.gdx.graphics.g2d.SpriteBatch;
import com.badlogic.gdx.graphics.glutils.ShapeRenderer;
import com.guangdongheroes.entity.Hero;
import com.guangdongheroes.entity.HeroFactory;

public class CharacterSelectScreen implements Screen {
    private GuangdongHeroesGame game;
    private ShapeRenderer shapeRenderer;
    private SpriteBatch batch;
    
    private boolean isTwoPlayerMode;
    private int player1Selection = 0;
    private int player2Selection = 2;
    private String[] heroNames;
    
    private float confirmTimer = 0;
    private boolean player1Confirmed = false;
    private boolean player2Confirmed = false;
    
    public CharacterSelectScreen(GuangdongHeroesGame game, boolean twoPlayerMode) {
        this.game = game;
        this.isTwoPlayerMode = twoPlayerMode;
        this.heroNames = HeroFactory.getAllHeroNames();
        this.shapeRenderer = new ShapeRenderer();
        this.batch = new SpriteBatch();
    }
    
    @Override
    public void show() {
    }
    
    @Override
    public void render(float delta) {
        Gdx.gl.glClearColor(0.1f, 0.1f, 0.15f, 1);
        Gdx.gl.glClear(Gdx.gl.GL_COLOR_BUFFER_BIT);
        
        batch.begin();
        
        game.titleFont.setColor(Color.GOLD);
        game.titleFont.draw(batch, isTwoPlayerMode ? "双人对战 - 角色选择" : "单人模式 - 角色选择", 
                          GuangdongHeroesGame.SCREEN_WIDTH/2f - 200, GuangdongHeroesGame.SCREEN_HEIGHT - 50);
        
        float heroWidth = 180;
        float heroHeight = 250;
        float startY = GuangdongHeroesGame.SCREEN_HEIGHT - 150;
        float spacing = 30;
        float totalWidth = heroNames.length * heroWidth + (heroNames.length - 1) * spacing;
        float startX = (GuangdongHeroesGame.SCREEN_WIDTH - totalWidth) / 2;
        
        for (int i = 0; i < heroNames.length; i++) {
            float x = startX + i * (heroWidth + spacing);
            
            shapeRenderer.begin(ShapeRenderer.ShapeType.Filled);
            if (i == player1Selection && !player1Confirmed) {
                shapeRenderer.setColor(Color.BLUE);
            } else if (i == player2Selection && isTwoPlayerMode && !player2Confirmed) {
                shapeRenderer.setColor(Color.RED);
            } else {
                shapeRenderer.setColor(Color.DARK_GRAY);
            }
            shapeRenderer.rect(x, startY - heroHeight, heroWidth, heroHeight);
            shapeRenderer.end();
            
            shapeRenderer.begin(ShapeRenderer.ShapeType.Line);
            shapeRenderer.setColor(Color.GOLD);
            shapeRenderer.rect(x, startY - heroHeight, heroWidth, heroHeight);
            shapeRenderer.end();
            
            Hero hero = HeroFactory.createHeroByName(heroNames[i]);
            
            game.font.setColor(Color.WHITE);
            game.font.draw(batch, heroNames[i], x + heroWidth/2f - 30, startY - 30);
            
            game.font.setColor(Color.LIGHT_GRAY);
            game.font.draw(batch, "HP:" + hero.maxHp, x + 10, startY - 60);
            game.font.draw(batch, "攻击:" + (int)hero.attackPower, x + 10, startY - 85);
            game.font.draw(batch, "速度:" + (int)hero.moveSpeed, x + 10, startY - 110);
            
            game.font.setColor(Color.CYAN);
            game.font.draw(batch, hero.skill1Name, x + 10, startY - heroHeight + 70);
            game.font.draw(batch, hero.skill2Name, x + 10, startY - heroHeight + 45);
        }
        
        if (isTwoPlayerMode) {
            game.font.setColor(Color.BLUE);
            game.font.draw(batch, "玩家1: W/S 选择, Q 确认", 50, GuangdongHeroesGame.SCREEN_HEIGHT/2);
            
            game.font.setColor(Color.RED);
            game.font.draw(batch, "玩家2: ↑/↓ 选择, P 确认", GuangdongHeroesGame.SCREEN_WIDTH - 280, GuangdongHeroesGame.SCREEN_HEIGHT/2);
        } else {
            game.font.setColor(Color.WHITE);
            game.font.draw(batch, "使用 W/S 选择角色, Q 确认开始", GuangdongHeroesGame.SCREEN_WIDTH/2f - 180, 50);
            game.font.draw(batch, "按 ESC 返回主菜单", GuangdongHeroesGame.SCREEN_WIDTH/2f - 100, 20);
        }
        
        batch.end();
        
        handleInput();
        
        if ((!isTwoPlayerMode && player1Confirmed) || 
            (isTwoPlayerMode && player1Confirmed && player2Confirmed)) {
            confirmTimer += delta;
            if (confirmTimer > 1f) {
                confirmTimer = 0;
                player1Confirmed = false;
                player2Confirmed = false;
                game.setScreen(new GameScreen(game, 
                    HeroFactory.createHeroByName(heroNames[player1Selection]),
                    isTwoPlayerMode ? HeroFactory.createHeroByName(heroNames[player2Selection]) : null));
            }
        }
    }
    
    private void handleInput() {
        if (!isTwoPlayerMode) {
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.W)) {
                player1Selection = (player1Selection - 1 + heroNames.length) % heroNames.length;
            }
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.S)) {
                player1Selection = (player1Selection + 1) % heroNames.length;
            }
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.Q)) {
                player1Confirmed = true;
            }
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.ESCAPE)) {
                game.setScreen(new MainMenuScreen(game));
            }
        } else {
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.W) && !player1Confirmed) {
                player1Selection = (player1Selection - 1 + heroNames.length) % heroNames.length;
            }
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.S) && !player1Confirmed) {
                player1Selection = (player1Selection + 1) % heroNames.length;
            }
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.Q)) {
                player1Confirmed = true;
            }
            
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.UP) && !player2Confirmed) {
                player2Selection = (player2Selection - 1 + heroNames.length) % heroNames.length;
            }
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.DOWN) && !player2Confirmed) {
                player2Selection = (player2Selection + 1) % heroNames.length;
            }
            if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.P)) {
                player2Confirmed = true;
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
