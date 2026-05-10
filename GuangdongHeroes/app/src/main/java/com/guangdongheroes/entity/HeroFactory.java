package com.guangdongheroes.entity;

import com.badlogic.gdx.graphics.Color;

public class HeroFactory {
    
    public static Hero createYuanConghuan() {
        return new Hero(
            "袁崇焕",
            "明末抗清名将，广东东莞人",
            1100,
            95f,
            80f,
            250f,
            450f,
            new Color(0.2f, 0.6f, 0.8f, 1f),
            "穿云剑",
            "护国盾",
            4f,
            6f
        );
    }
    
    public static Hero createHuangZhong() {
        return new Hero(
            "黄忠",
            "蜀汉五虎上将",
            900,
            110f,
            50f,
            200f,
            400f,
            new Color(0.9f, 0.7f, 0.1f, 1f),
            "连环箭",
            "落日弓",
            3f,
            8f
        );
    }
    
    public static Hero createYuanShikai() {
        return new Hero(
            "袁世凯",
            "北洋军阀首领",
            1300,
            130f,
            90f,
            180f,
            380f,
            new Color(0.6f, 0.3f, 0.1f, 1f),
            "霸王拳",
            "天崩拳",
            5f,
            10f
        );
    }
    
    public static Hero createWuSangui() {
        return new Hero(
            "吴三桂",
            "明末清初将领",
            950,
            100f,
            60f,
            350f,
            480f,
            new Color(0.7f, 0.2f, 0.4f, 1f),
            "闪电刀",
            "疾风步",
            3f,
            5f
        );
    }
    
    public static Hero createHuangFeihong() {
        return new Hero(
            "黄飞鸿",
            "清末武术宗师，广东佛山人",
            1000,
            105f,
            70f,
            300f,
            460f,
            new Color(0.1f, 0.7f, 0.3f, 1f),
            "洪拳",
            "佛山无影脚",
            4f,
            7f
        );
    }
    
    public static Hero createYeWen() {
        return new Hero(
            "叶问",
            "咏春拳宗师，广东佛山人",
            850,
            115f,
            55f,
            320f,
            470f,
            new Color(0.4f, 0.6f, 0.4f, 1f),
            "日字冲拳",
            "标指",
            3.5f,
            6.5f
        );
    }
    
    public static Hero createHeroByName(String name) {
        switch (name) {
            case "袁崇焕": return createYuanConghuan();
            case "黄忠": return createHuangZhong();
            case "袁世凯": return createYuanShikai();
            case "吴三桂": return createWuSangui();
            case "黄飞鸿": return createHuangFeihong();
            case "叶问": return createYeWen();
            default: return createYuanConghuan();
        }
    }
    
    public static String[] getAllHeroNames() {
        return new String[]{"袁崇焕", "黄忠", "袁世凯", "吴三桂", "黄飞鸿", "叶问"};
    }
}
