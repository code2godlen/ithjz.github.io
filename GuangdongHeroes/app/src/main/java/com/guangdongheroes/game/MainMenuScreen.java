package com.guangdongheroes.game;

import com.badlogic.gdx.Gdx;
import com.badlogic.gdx.Screen;
import com.badlogic.gdx.graphics.Color;
import com.badlogic.gdx.graphics.g2d.SpriteBatch;
import com.badlogic.gdx.graphics.glutils.ShapeRenderer;

public class MainMenuScreen implements Screen {
    private GuangdongHeroesGame game;
    private ShapeRenderer shapeRenderer;
    private SpriteBatch batch;
    
    private int selectedIndex = 0;
    private String[] menuItems = {"开始游戏", "双人对战", "角色图鉴", "退出游戏"};
    private float[] itemY = new float[4];
    
    public MainMenuScreen(GuangdongHeroesGame game) {
        this.game = game;
        this.shapeRenderer = new ShapeRenderer();
        this.batch = new SpriteBatch();
        
        for (int i = 0; i < 4; i++) {
            itemY[i] = 400 - i * 80;
        }
    }
    
    @Override
    public void show() {
    }
    
    @Override
    public void render(float delta) {
        Gdx.gl.glClearColor(0.1f, 0.05f, 0.02f, 1);
        Gdx.gl.glClear(Gdx.gl.GL_COLOR_BUFFER_BIT);
        
        shapeRenderer.begin(ShapeRenderer.ShapeType.Filled);
        shapeRenderer.setColor(0.2f, 0.1f, 0.05f, 1);
        shapeRenderer.rect(0, 0, GuangdongHeroesGame.SCREEN_WIDTH, GuangdongHeroesGame.SCREEN_HEIGHT);
        shapeRenderer.end();
        
        batch.begin();
        
        game.titleFont.setColor(Color.GOLD);
        game.titleFont.draw(batch, "广东英豪传", GuangdongHeroesGame.SCREEN_WIDTH/2f - 150, GuangdongHeroesGame.SCREEN_HEIGHT - 100);
        
        game.font.setColor(Color.WHITE);
        game.font.draw(batch, "英雄格斗游戏", GuangdongHeroesGame.SCREEN_WIDTH/2f - 80, GuangdongHeroesGame.SCREEN_HEIGHT - 150);
        
        for (int i = 0; i < menuItems.length; i++) {
            if (i == selectedIndex) {
                game.font.setColor(Color.GOLD);
                batch.drawRect(GuangdongHeroesGame.SCREEN_WIDTH/2f - 100, itemY[i] - 10, 200, 40);
                shapeRenderer.begin(ShapeRenderer.ShapeType.Filled);
                shapeRenderer.setColor(Color.YELLOW);
                shapeRenderer.rect(GuangdongHeroesGame.SCREEN_WIDTH/2f - 100, itemY[i] - 10, 200, 40);
                shapeRenderer.end();
                game.font.setColor(Color.BLACK);
            } else {
                game.font.setColor(Color.WHITE);
            }
            game.font.draw(batch, menuItems[i], GuangdongHeroesGame.SCREEN_WIDTH/2f - 50, itemY[i] + 10);
        }
        
        game.font.setColor(Color.LIGHT_GRAY);
        game.font.draw(batch, "使用 ↑↓ 选择，Enter 确认", GuangdongHeroesGame.SCREEN_WIDTH/2f - 120, 50);
        
        batch.end();
        
        handleInput();
    }
    
    private void handleInput() {
        if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.UP)) {
            selectedIndex = (selectedIndex - 1 + menuItems.length) % menuItems.length;
        }
        if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.DOWN)) {
            selectedIndex = (selectedIndex + 1) % menuItems.length;
        }
        if (Gdx.input.isKeyJustPressed(com.badlogic.gdx.Input.Keys.ENTER)) {
            selectMenuItem();
        }
    }
    
    private void selectMenuItem() {
        switch (selectedIndex) {
            case 0:
                game.setScreen(new CharacterSelectScreen(game, false));
                break;
            case 1:
                game.setScreen(new CharacterSelectScreen(game, true));
                break;
            case 2:
                game.setScreen(new HeroGalleryScreen(game));
                break;
            case 3:
                Gdx.app.exit();
                break;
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
