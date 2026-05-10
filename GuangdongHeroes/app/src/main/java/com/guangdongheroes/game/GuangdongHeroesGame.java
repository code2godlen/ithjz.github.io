package com.guangdongheroes.game;

import com.badlogic.gdx.Game;
import com.badlogic.gdx.Gdx;
import com.badlogic.gdx.audio.Music;
import com.badlogic.gdx.audio.Sound;
import com.badlogic.gdx.graphics.g2d.BitmapFont;
import com.badlogic.gdx.graphics.g2d.SpriteBatch;

public class GuangdongHeroesGame extends Game {
    public SpriteBatch batch;
    public BitmapFont font;
    public BitmapFont titleFont;
    public Music bgMusic;
    public Sound hitSound;
    public Sound skillSound;
    public Sound jumpSound;
    public Sound selectSound;
    
    public static final int SCREEN_WIDTH = 1280;
    public static final int SCREEN_HEIGHT = 720;
    
    public static final float GRAVITY = -980f;
    public static final float GROUND_Y = 100f;
    
    @Override
    public void create() {
        batch = new SpriteBatch();
        font = new BitmapFont();
        font.getData().setScale(2f);
        
        titleFont = new BitmapFont();
        titleFont.getData().setScale(3f);
        
        setScreen(new MainMenuScreen(this));
    }
    
    @Override
    public void render() {
        super.render();
    }
    
    @Override
    public void dispose() {
        batch.dispose();
        font.dispose();
        titleFont.dispose();
        if (bgMusic != null) bgMusic.dispose();
        if (hitSound != null) hitSound.dispose();
        if (skillSound != null) skillSound.dispose();
        if (jumpSound != null) jumpSound.dispose();
        if (selectSound != null) selectSound.dispose();
    }
}
