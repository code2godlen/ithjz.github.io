package com.guangdongheroes.entity;

import com.badlogic.gdx.graphics.Color;
import com.badlogic.gdx.graphics.g2d.SpriteBatch;
import com.badlogic.gdx.math.Vector2;
import com.badlogic.gdx.physics.box2d.Body;
import com.badlogic.gdx.physics.box2d.BodyDef;
import com.badlogic.gdx.physics.box2d.FixtureDef;
import com.badlogic.gdx.physics.box2d.PolygonShape;
import com.badlogic.gdx.physics.box2d.World;
import com.guangdongheroes.game.GuangdongHeroesGame;

public class Hero {
    public String name;
    public String description;
    public int maxHp;
    public int currentHp;
    public float attackPower;
    public float defensePower;
    public float moveSpeed;
    public float jumpForce;
    public float skill1Cooldown;
    public float skill2Cooldown;
    public float skill1CurrentCooldown = 0;
    public float skill2CurrentCooldown = 0;
    public String skill1Name;
    public String skill2Name;
    public Color color;
    
    public Vector2 position;
    public Vector2 velocity;
    public boolean isGrounded;
    public boolean isAttacking;
    public boolean isUsingSkill1;
    public boolean isUsingSkill2;
    public boolean isFacingRight;
    public boolean isHit;
    public float hitTimer = 0;
    public float attackTimer = 0;
    public float skillTimer = 0;
    
    public Body body;
    public World world;
    
    public static final float WIDTH = 60f;
    public static final float HEIGHT = 100f;
    
    public Hero(String name, String description, int hp, float attack, float defense, 
                float speed, float jumpForce, Color color,
                String skill1Name, String skill2Name, float skill1Cd, float skill2Cd) {
        this.name = name;
        this.description = description;
        this.maxHp = hp;
        this.currentHp = hp;
        this.attackPower = attack;
        this.defensePower = defense;
        this.moveSpeed = speed;
        this.jumpForce = jumpForce;
        this.color = color;
        this.skill1Name = skill1Name;
        this.skill2Name = skill2Name;
        this.skill1Cooldown = skill1Cd;
        this.skill2Cooldown = skill2Cd;
        this.position = new Vector2(0, GuangdongHeroesGame.GROUND_Y);
        this.velocity = new Vector2(0, 0);
        this.isGrounded = true;
        this.isFacingRight = true;
    }
    
    public void update(float delta) {
        if (isHit) {
            hitTimer -= delta;
            if (hitTimer <= 0) {
                isHit = false;
            }
        }
        
        if (isAttacking) {
            attackTimer -= delta;
            if (attackTimer <= 0) {
                isAttacking = false;
            }
        }
        
        if (isUsingSkill1 || isUsingSkill2) {
            skillTimer -= delta;
            if (skillTimer <= 0) {
                isUsingSkill1 = false;
                isUsingSkill2 = false;
            }
        }
        
        if (skill1CurrentCooldown > 0) {
            skill1CurrentCooldown -= delta;
        }
        if (skill2CurrentCooldown > 0) {
            skill2CurrentCooldown -= delta;
        }
    }
    
    public void moveLeft() {
        velocity.x = -moveSpeed;
        isFacingRight = false;
    }
    
    public void moveRight() {
        velocity.x = moveSpeed;
        isFacingRight = true;
    }
    
    public void stopMoving() {
        velocity.x = 0;
    }
    
    public void jump() {
        if (isGrounded) {
            velocity.y = jumpForce;
            isGrounded = false;
        }
    }
    
    public void attack() {
        if (!isAttacking && !isUsingSkill1 && !isUsingSkill2) {
            isAttacking = true;
            attackTimer = 0.3f;
        }
    }
    
    public void useSkill1() {
        if (skill1CurrentCooldown <= 0 && !isUsingSkill1 && !isUsingSkill2) {
            isUsingSkill1 = true;
            skillTimer = 0.8f;
            skill1CurrentCooldown = skill1Cooldown;
        }
    }
    
    public void useSkill2() {
        if (skill2CurrentCooldown <= 0 && !isUsingSkill1 && !isUsingSkill2) {
            isUsingSkill2 = true;
            skillTimer = 1.0f;
            skill2CurrentCooldown = skill2Cooldown;
        }
    }
    
    public void takeDamage(float damage) {
        float actualDamage = Math.max(1, damage - defensePower * 0.5f);
        currentHp -= (int)actualDamage;
        if (currentHp < 0) currentHp = 0;
        isHit = true;
        hitTimer = 0.2f;
    }
    
    public boolean isAlive() {
        return currentHp > 0;
    }
    
    public float getAttackRange() {
        if (isUsingSkill1) return WIDTH * 2.5f;
        if (isUsingSkill2) return WIDTH * 3f;
        return WIDTH * 1.5f;
    }
    
    public float getAttackDamage() {
        if (isUsingSkill1) return attackPower * 1.8f;
        if (isUsingSkill2) return attackPower * 2.5f;
        return attackPower;
    }
    
    public void draw(SpriteBatch batch, GuangdongHeroesGame game) {
        float drawX = position.x;
        float drawY = position.y;
        
        if (isHit && ((int)(hitTimer * 20) % 2 == 0)) {
            return;
        }
        
        Color drawColor;
        if (isUsingSkill1) {
            drawColor = Color.YELLOW;
        } else if (isUsingSkill2) {
            drawColor = Color.RED;
        } else if (isAttacking) {
            drawColor = Color.ORANGE;
        } else {
            drawColor = color;
        }
        
        game.font.setColor(drawColor);
        
        String charDisplay = name.substring(0, 1);
        game.font.draw(batch, charDisplay, drawX + WIDTH/2f - 15, drawY + HEIGHT/2f + 10);
    }
    
    public void reset() {
        currentHp = maxHp;
        position.set(0, GuangdongHeroesGame.GROUND_Y);
        velocity.set(0, 0);
        isGrounded = true;
        isAttacking = false;
        isUsingSkill1 = false;
        isUsingSkill2 = false;
        isHit = false;
        hitTimer = 0;
        attackTimer = 0;
        skillTimer = 0;
        skill1CurrentCooldown = 0;
        skill2CurrentCooldown = 0;
    }
}
