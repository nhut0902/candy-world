import Phaser from 'phaser';
import { C } from './config/config';

// ═══ ASSET GENERATOR ═══
function genAssets(s: Phaser.Scene) {
    const g = s.add.graphics();
    const P=0xff6b9d,Y=0xffd66b,W=0xffffff,K=0x000000,D=0x1a0a2e;
    // Player idle
    g.fillStyle(D,1);g.fillRect(3,1,10,14);g.fillStyle(P,1);g.fillRect(4,2,8,6);g.fillStyle(Y,1);g.fillRect(4,8,8,5);
    g.fillStyle(P,1);g.fillRect(3,13,4,3);g.fillRect(9,13,4,3);g.fillStyle(W,1);g.fillRect(6,4,2,2);g.fillRect(9,4,2,2);
    g.fillStyle(K,1);g.fillRect(7,5,1,1);g.fillRect(10,5,1,1);g.fillStyle(Y,1);g.fillRect(7,7,2,1);
    g.generateTexture('p_idle',16,16);g.clear();
    // Player run1
    g.fillStyle(D,1);g.fillRect(3,1,10,14);g.fillStyle(P,1);g.fillRect(4,2,8,6);g.fillStyle(Y,1);g.fillRect(4,8,8,5);
    g.fillStyle(P,1);g.fillRect(2,12,4,4);g.fillRect(10,14,4,2);g.fillStyle(W,1);g.fillRect(6,4,2,2);g.fillRect(9,4,2,2);
    g.fillStyle(K,1);g.fillRect(7,5,1,1);g.fillRect(10,5,1,1);g.generateTexture('p_run1',16,16);g.clear();
    // Player run2
    g.fillStyle(D,1);g.fillRect(3,1,10,14);g.fillStyle(P,1);g.fillRect(4,2,8,6);g.fillStyle(Y,1);g.fillRect(4,8,8,5);
    g.fillStyle(P,1);g.fillRect(4,14,4,2);g.fillRect(10,12,4,4);g.fillStyle(W,1);g.fillRect(6,4,2,2);g.fillRect(9,4,2,2);
    g.fillStyle(K,1);g.fillRect(7,5,1,1);g.fillRect(10,5,1,1);g.generateTexture('p_run2',16,16);g.clear();
    // Player jump
    g.fillStyle(D,1);g.fillRect(3,1,10,14);g.fillStyle(P,1);g.fillRect(4,2,8,6);g.fillStyle(Y,1);g.fillRect(4,8,8,5);
    g.fillStyle(P,1);g.fillRect(2,10,4,3);g.fillRect(10,10,4,3);g.fillStyle(W,1);g.fillRect(6,4,2,2);g.fillRect(9,4,2,2);
    g.fillStyle(K,1);g.fillRect(7,5,1,1);g.fillRect(10,5,1,1);g.generateTexture('p_jump',16,16);g.clear();
    // Player death
    g.fillStyle(D,1);g.fillRect(2,6,12,8);g.fillStyle(P,1);g.fillRect(3,7,10,4);g.fillStyle(Y,1);g.fillRect(3,11,10,2);
    g.fillStyle(0x888888,1);g.fillRect(5,8,1,1);g.fillRect(10,8,1,1);g.generateTexture('p_death',16,16);g.clear();
    // Enemy idle
    g.fillStyle(D,1);g.fillRect(2,1,12,14);g.fillStyle(0xff4444,1);g.fillRect(3,2,10,8);g.fillStyle(0xff8844,1);g.fillRect(3,10,4,4);g.fillRect(9,10,4,4);
    g.fillStyle(W,1);g.fillRect(5,5,2,2);g.fillRect(9,5,2,2);g.fillStyle(K,1);g.fillRect(6,6,1,1);g.fillRect(10,6,1,1);
    g.generateTexture('e_idle',16,16);g.clear();
    // Enemy walk1
    g.fillStyle(D,1);g.fillRect(2,1,12,14);g.fillStyle(0xff4444,1);g.fillRect(3,2,10,8);g.fillStyle(0xff8844,1);g.fillRect(2,9,4,5);g.fillRect(10,11,4,3);
    g.fillStyle(W,1);g.fillRect(5,5,2,2);g.fillRect(9,5,2,2);g.fillStyle(K,1);g.fillRect(6,6,1,1);g.fillRect(10,6,1,1);
    g.generateTexture('e_walk1',16,16);g.clear();
    // Enemy walk2
    g.fillStyle(D,1);g.fillRect(2,1,12,14);g.fillStyle(0xff4444,1);g.fillRect(3,2,10,8);g.fillStyle(0xff8844,1);g.fillRect(2,11,4,3);g.fillRect(10,9,4,5);
    g.fillStyle(W,1);g.fillRect(5,5,2,2);g.fillRect(9,5,2,2);g.fillStyle(K,1);g.fillRect(6,6,1,1);g.fillRect(10,6,1,1);
    g.generateTexture('e_walk2',16,16);g.clear();
    // Coin
    g.fillStyle(0xffd66b,1);g.fillCircle(6,6,5);g.fillStyle(0xffaa00,1);g.fillCircle(6,6,3);g.fillStyle(0xffd66b,1);g.fillRect(5,4,2,4);
    g.generateTexture('coin',12,12);g.clear();
    // Candy
    g.fillStyle(0xff6b9d,1);g.fillCircle(6,5,4);g.fillStyle(0xffffff,1);g.fillRect(5,2,1,6);g.fillRect(3,4,5,1);g.fillStyle(0x888888,1);g.fillRect(5,9,2,5);
    g.generateTexture('candy',12,14);g.clear();
    // Health
    g.fillStyle(0xff4444,1);g.fillRect(2,1,3,3);g.fillRect(5,1,3,3);g.fillRect(1,3,9,3);g.fillRect(2,5,7,2);g.fillRect(3,7,5,1);g.fillRect(4,8,3,1);
    g.generateTexture('health',10,10);g.clear();
    // Star
    g.fillStyle(0xffd66b,1);g.fillRect(5,0,3,3);g.fillRect(3,3,7,3);g.fillRect(0,5,13,3);g.fillRect(3,7,7,3);g.fillRect(5,9,3,3);
    g.generateTexture('star',13,12);g.clear();
    // Ground tile
    g.fillStyle(0x4a2c5a,1);g.fillRect(0,0,16,16);g.fillStyle(0xff6b9d,1);g.fillRect(0,0,16,4);g.fillStyle(0xb56bff,1);g.fillRect(2,2,3,2);g.fillRect(8,2,3,2);
    g.fillStyle(0x3a1c4a,1);g.fillRect(0,4,16,2);g.fillStyle(0x4a2c5a,1);g.fillRect(3,7,3,2);g.fillRect(10,10,3,2);
    g.generateTexture('ground',16,16);g.clear();
    // Platform tile
    g.fillStyle(0x6b3a7a,1);g.fillRect(0,0,16,16);g.fillStyle(0xff6b9d,1);g.fillRect(0,0,16,3);g.fillStyle(0xb56bff,1);g.fillRect(2,5,3,2);g.fillRect(10,8,3,2);
    g.generateTexture('platform',16,16);g.clear();
    // Breakable
    g.fillStyle(0xffd66b,1);g.fillRect(0,0,16,16);g.fillStyle(0xffaa00,1);g.fillRect(0,0,16,2);g.fillRect(0,14,16,2);
    g.fillStyle(0xff6b9d,1);g.fillRect(3,3,3,3);g.fillRect(10,3,3,3);g.fillRect(3,10,3,3);g.fillRect(10,10,3,3);
    g.generateTexture('breakable',16,16);g.clear();
    // Spike
    g.fillStyle(0xaaaaaa,1);g.fillRect(0,10,4,6);g.fillRect(6,8,4,8);g.fillRect(12,10,4,6);g.fillStyle(0xdddddd,1);g.fillRect(1,10,2,4);g.fillRect(7,8,2,6);g.fillRect(13,10,2,4);
    g.generateTexture('spike',16,16);g.clear();
    // Checkpoint
    g.fillStyle(0x888888,1);g.fillRect(7,0,2,16);g.fillStyle(0x6bc5ff,1);g.fillRect(9,1,6,5);g.generateTexture('checkpoint',16,16);g.clear();
    // Particles
    g.fillStyle(0xffd66b,1);g.fillRect(2,0,1,5);g.fillRect(0,2,5,1);g.generateTexture('p_sparkle',5,5);g.clear();
    g.fillStyle(0xddccaa,1);g.fillCircle(2,2,2);g.generateTexture('p_dust',4,4);g.clear();
    g.fillStyle(0xff6b9d,1);g.fillCircle(3,3,3);g.generateTexture('p_star',6,6);g.clear();
    g.fillStyle(0xff4444,1);g.fillCircle(4,4,4);g.fillStyle(0xffd66b,1);g.fillCircle(4,4,2);g.generateTexture('p_explode',8,8);g.clear();
    // Background
    const bw=480,bh=270;
    for(let y=0;y<bh;y++){const t=y/bh;g.fillStyle(((Math.floor(26+t*20))<<16)|((Math.floor(10+t*30))<<8)|Math.floor(46+t*40),1);g.fillRect(0,y,bw,1);}
    g.fillStyle(0xffffff,0.3);g.fillCircle(80,40,15);g.fillCircle(100,35,20);g.fillCircle(120,45,15);g.fillCircle(350,60,18);g.fillCircle(380,55,22);g.fillCircle(410,65,16);
    g.fillStyle(0x2a1a4a,0.6);g.fillRect(0,180,480,90);g.fillTriangle(60,180,120,120,180,180);g.fillTriangle(200,180,280,100,360,180);g.fillTriangle(340,180,420,130,480,180);
    g.generateTexture('bg',bw,bh);g.clear();
    // Boss (48x48)
    g.fillStyle(0x1a0a2e,1);g.fillRect(4,4,40,40);g.fillStyle(0x9933ff,1);g.fillRect(8,8,32,28);g.fillStyle(0xcc66ff,1);g.fillRect(4,20,40,16);
    g.fillStyle(0xff4444,1);g.fillRect(12,8,8,6);g.fillRect(28,8,8,6);g.fillStyle(0xffffff,1);g.fillRect(14,10,3,3);g.fillRect(30,10,3,3);
    g.fillStyle(0x000000,1);g.fillRect(15,11,2,2);g.fillRect(31,11,2,2);g.fillStyle(0xffd66b,1);g.fillRect(10,0,4,4);g.fillRect(20,0,4,4);g.fillRect(30,0,4,4);g.fillRect(8,2,32,3);
    g.fillStyle(0x660066,1);g.fillRect(16,24,16,4);g.fillStyle(0x9933ff,1);g.fillRect(0,16,8,12);g.fillRect(40,16,8,12);
    g.generateTexture('boss',48,48);
    g.destroy();
}

// ═══ GAME SCENE ═══
class GameScene extends Phaser.Scene {
    player!: Phaser.Physics.Arcade.Sprite;
    ground!: Phaser.Physics.Arcade.StaticGroup;
    breakable!: Phaser.Physics.Arcade.StaticGroup;
    spikes!: Phaser.Physics.Arcade.StaticGroup;
    checkpoints!: Phaser.Physics.Arcade.StaticGroup;
    enemies: any[] = []; collectibles: any[] = []; platforms: any[] = [];
    boss!: Phaser.Physics.Arcade.Sprite; bossActive=false; bossHP=100;
    exit!: Phaser.GameObjects.Rectangle;
    cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    kA!: Phaser.Input.Keyboard.Key; kD!: Phaser.Input.Keyboard.Key; kW!: Phaser.Input.Keyboard.Key; kSp!: Phaser.Input.Keyboard.Key; kSh!: Phaser.Input.Keyboard.Key; kEsc!: Phaser.Input.Keyboard.Key;
    canDJ=true; dashing=false; dashT=0; wallSliding=false; faceR=true; inv=false; invT=0;
    score=0; coins=0; candies=0; lives=3; health=100; cpActive: any=null;
    bg!: Phaser.GameObjects.TileSprite; particles!: Phaser.GameObjects.Particles.ParticleEmitter;

    constructor(){super({key:'game'})}

    create(){
        const wW=2400;this.physics.world.setBounds(0,0,wW,C.H);this.cameras.main.setBounds(0,0,wW,C.H);
        this.bg=this.add.tileSprite(0,0,C.W,C.H,'bg').setOrigin(0).setScrollFactor(0);
        this.particles=this.add.particles('p_sparkle');
        this.ground=this.physics.add.staticGroup();this.breakable=this.physics.add.staticGroup();
        this.spikes=this.physics.add.staticGroup();this.checkpoints=this.physics.add.staticGroup();
        const ts=C.TS,gY=C.H-ts;
        // Ground
        [[0,20],[22,8],[32,15],[50,6],[58,20],[80,12],[95,20],[120,30],[140,10]].forEach(([s,l])=>{for(let i=0;i<l;i++)this.ground.create((s+i)*ts,gY,'ground').setOrigin(0).refreshBody();});
        // Platforms
        [[8,4,4],[14,6,3],[24,5,3],[35,4,4],[42,7,3],[52,5,3],[60,4,4],[68,6,3],[75,8,3],[85,5,3],[92,7,3],[100,4,4],[108,6,3],[115,4,3]].forEach(([x,y,l])=>{for(let i=0;i<l;i++)this.ground.create(x*ts+i*ts,gY-y*ts,'platform').setOrigin(0).refreshBody();});
        // Breakable
        [[16,8],[17,8],[44,9],[45,9],[70,8],[110,8]].forEach(([x,y])=>this.breakable.create(x*ts,gY-y*ts,'breakable').setOrigin(0).refreshBody());
        // Spikes
        [[20],[48],[78],[94]].forEach(([x])=>this.spikes.create(x*ts+8,gY-ts,'spike').setOrigin(0).refreshBody());
        // Moving platforms
        [[28,5,0,40,30],[55,6,50,0,25],[90,5,0,50,30],[118,6,60,0,25]].forEach(([x,y,rx,ry,sp])=>{
            const s=this.physics.add.sprite(x*ts,gY-y*ts,'platform');s.setImmovable(true);s.body.setAllowGravity(false);s.body.setAllowDrag(false);
            this.platforms.push({sprite:s,startX:x*ts,startY:gY-y*ts,rangeX:rx,rangeY:ry,speed:sp,phase:0});
        });
        // Checkpoints
        [[32,2],[58,2],[95,2],[120,2]].forEach(([x,y])=>{const cp=this.checkpoints.create(x*ts,gY-y*ts,'checkpoint').setOrigin(0.5,0).refreshBody();cp.setData('act',false);cp.setTint(0x888888);});
        // Collectibles
        [[5*16,200,'coin'],[6*16,200,'coin'],[7*16,200,'coin'],[9*16,160,'coin'],[10*16,160,'coin'],[15*16,120,'candy'],[25*16,160,'coin'],[26*16,160,'coin'],[36*16,160,'coin'],[37*16,160,'coin'],[43*16,100,'candy'],[53*16,160,'coin'],[61*16,160,'coin'],[62*16,160,'coin'],[69*16,120,'health'],[76*16,80,'candy'],[86*16,160,'coin'],[87*16,160,'coin'],[93*16,120,'star'],[101*16,160,'coin'],[102*16,160,'coin'],[109*16,120,'candy'],[116*16,160,'coin'],[130*16,180,'coin'],[131*16,180,'coin'],[132*16,180,'coin'],[133*16,180,'coin'],[134*16,180,'candy'],[135*16,180,'candy']].forEach(([x,y,t])=>{
            const s=this.physics.add.sprite(x,y,t);s.setBounce(0.3);s.body.setAllowGravity(false);
            this.tweens.add({targets:s,y:y-4,duration:800,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
            this.collectibles.push({sprite:s,type:t,collected:false});
        });
        // Enemies
        [[12*16,200],[30*16,200],[38*16,200],[50*16,200],[65*16,200],[72*16,200],[83*16,200],[97*16,200],[105*16,200],[112*16,200],[125*16,200],[130*16,200]].forEach(([x,y])=>{
            const s=this.physics.add.sprite(x,y,'e_idle');s.setBounce(0.2);s.setCollideWorldBounds(true);s.play('e_walk');
            this.enemies.push({sprite:s,startX:x,range:48,speed:30,alive:true});
        });
        // Boss
        this.boss=this.physics.add.sprite(145*16,gY-40,'boss');this.boss.setBounce(0.1);this.boss.setCollideWorldBounds(true);this.boss.setVisible(false);
        // Exit
        this.exit=this.add.rectangle(148*16,gY-ts*3,ts*2,ts*4,0x6bc5ff);this.physics.add.existing(this.exit,true);
        // Player
        this.player=this.physics.add.sprite(30,200,'p_idle');this.player.setBounce(0.1);this.player.setCollideWorldBounds(true);this.player.setSize(10,14);this.player.setOffset(3,2);this.player.play('p_idle');
        // Collisions
        this.physics.add.collider(this.player,this.ground,()=>{this.canDJ=true;this.wallSliding=false;});
        this.physics.add.collider(this.player,this.breakable,()=>{this.canDJ=true;});
        this.physics.add.collider(this.player,this.spikes,()=>this.dmg(25));
        this.physics.add.collider(this.player,this.platforms.map(p=>p.sprite),()=>{this.canDJ=true;});
        this.physics.add.overlap(this.player,this.enemies.map(e=>e.sprite),(_p,es)=>{
            const e=this.enemies.find(en=>en.sprite===es);if(!e||!e.alive)return;
            if(this.player.body.velocity.y>0&&this.player.y<e.sprite.y-4){e.alive=false;e.sprite.destroy();this.player.setVelocityY(-200);this.score+=50;this.emitP(e.sprite.x,e.sprite.y,'p_explode',8);this.events.emit('ui');}
            else if(!this.inv)this.dmg(15);
        });
        this.physics.add.overlap(this.player,this.collectibles.map(c=>c.sprite),(_p,is)=>{
            const c=this.collectibles.find(co=>co.sprite===is);if(!c||c.collected)return;c.collected=true;c.sprite.destroy();
            if(c.type==='coin'){this.coins++;this.score+=10;this.emitP(is.x,is.y,'p_sparkle',5,0xffd66b);}
            else if(c.type==='candy'){this.candies++;this.score+=50;this.emitP(is.x,is.y,'p_star',6,0xff6b9d);}
            else if(c.type==='health'){this.health=Math.min(100,this.health+25);this.emitP(is.x,is.y,'p_sparkle',5,0xff4444);}
            else if(c.type==='star'){this.inv=true;this.invT=5000;this.player.setTint(0xffd66b);this.emitP(is.x,is.y,'p_star',10,0xffd66b);}
            this.events.emit('ui');
        });
        this.physics.add.overlap(this.player,this.checkpoints,(_p,cps)=>{
            const cp=cps as any;if(!cp.getData('act')){cp.setData('act',true);cp.clearTint();cp.setTint(0x6bc5ff);this.cpActive=cp;this.float(cp.x,cp.y-20,'Checkpoint!','#6bc5ff');}
        });
        this.physics.add.overlap(this.player,this.boss,()=>{
            if(!this.bossActive)return;
            if(this.player.body.velocity.y>0&&this.player.y<this.boss.y-10){this.bossHP-=25;this.player.setVelocityY(-250);this.boss.setTint(0xff0000);this.time.delayedCall(200,()=>this.boss.clearTint());this.emitP(this.boss.x,this.boss.y,'p_explode',6);if(this.bossHP<=0)this.killBoss();}
            else if(!this.inv)this.dmg(20);
        });
        this.physics.add.overlap(this.player,this.exit,()=>{if(!this.bossActive||this.bossHP<=0)this.win();});
        // Input
        this.cursors=this.input.keyboard!.createCursorKeys();
        this.kA=this.input.keyboard!.addKey('A');this.kD=this.input.keyboard!.addKey('D');this.kW=this.input.keyboard!.addKey('W');
        this.kSp=this.input.keyboard!.addKey('SPACE');this.kSh=this.input.keyboard!.addKey('SHIFT');this.kEsc=this.input.keyboard!.addKey('ESC');
        this.kEsc.on('down',()=>{this.scene.pause();this.scene.launch('pause');});
        this.cameras.main.startFollow(this.player,true,0.1,0.1);this.cameras.main.setDeadzone(60,30);
    }

    update(t:number,d:number){
        if(!this.player||!this.player.active)return;
        const L=this.cursors.left.isDown||this.kA.isDown,R=this.cursors.right.isDown||this.kD.isDown;
        const J=Phaser.Input.Keyboard.JustDown(this.cursors.up)||Phaser.Input.Keyboard.JustDown(this.kW)||Phaser.Input.Keyboard.JustDown(this.kSp);
        const D=Phaser.Input.Keyboard.JustDown(this.kSh);
        if(this.dashing){this.dashT-=d;if(this.dashT<=0){this.dashing=false;this.player.setAlpha(1);}}
        else{if(L){this.player.setVelocityX(-C.SP);this.faceR=false;if(this.player.body.blocked.down)this.player.play('p_run',true);this.player.flipX=true;}
        else if(R){this.player.setVelocityX(C.SP);this.faceR=true;if(this.player.body.blocked.down)this.player.play('p_run',true);this.player.flipX=false;}
        else{this.player.setVelocityX(0);if(this.player.body.blocked.down)this.player.play('p_idle',true);}}
        if(J)this.jump();
        if(J&&!this.player.body.blocked.down&&this.canDJ){this.player.setVelocityY(-C.DJ);this.canDJ=false;this.emitP(this.player.x,this.player.y+8,'p_dust',4);}
        if(D&&!this.dashing)this.dash();
        if(!this.player.body.blocked.down&&this.player.body.blocked.left&&L){this.player.setVelocityY(C.WS);this.wallSliding=true;}
        else if(!this.player.body.blocked.down&&this.player.body.blocked.right&&R){this.player.setVelocityY(C.WS);this.wallSliding=true;}
        else this.wallSliding=false;
        if(!this.player.body.blocked.down)this.player.play('p_jump',true);
        if(this.inv){this.invT-=d;if(this.invT<=0){this.inv=false;this.player.clearTint();}}
        for(const e of this.enemies){if(!e.alive||!e.sprite.active)continue;const dx=e.sprite.x-e.startX;if(Math.abs(dx)>e.range){e.speed=-e.speed;e.sprite.setVelocityX(e.speed);e.sprite.flipX=e.speed<0;}if(e.sprite.body.blocked.down)e.sprite.setVelocityX(e.speed);}
        for(const p of this.platforms){p.phase+=d*0.001*p.speed;const nx=p.startX+Math.sin(p.phase)*p.rangeX;const ny=p.startY+Math.sin(p.phase)*p.rangeY;p.sprite.x=nx;p.sprite.y=ny;p.sprite.body.reset(nx,ny);}
        if(!this.bossActive&&this.player.x>138*16){this.bossActive=true;this.boss.setVisible(true);this.float(this.boss.x,this.boss.y-30,'SOUR KING!','#ff4444');this.cameras.main.flash(500,255,0,0);}
        if(this.bossActive&&this.bossHP>0){const dX=this.player.x-this.boss.x;if(Math.abs(dX)>20){this.boss.setVelocityX(Math.sign(dX)*40);this.boss.flipX=dX<0;}else this.boss.setVelocityX(0);if(this.boss.body.blocked.down&&Math.random()<0.01)this.boss.setVelocityY(-200);}
        this.bg.tilePositionX=this.cameras.main.scrollX*0.3;
        if(this.player.y>C.H+20)this.dmg(100);
    }

    jump(){if(this.dashing)return;if(this.player.body.blocked.down){this.player.setVelocityY(-C.JP);this.canDJ=true;this.emitP(this.player.x,this.player.y+8,'p_dust',3);}else if(this.wallSliding){const d=this.player.body.blocked.left?1:-1;this.player.setVelocityX(d*150);this.player.setVelocityY(-C.JP*0.9);this.canDJ=true;this.wallSliding=false;}}
    dash(){this.dashing=true;this.dashT=C.DT;this.player.setVelocityX((this.faceR?1:-1)*C.DS);this.player.setVelocityY(0);this.player.setAlpha(0.6);this.emitP(this.player.x,this.player.y,'p_sparkle',5);}
    dmg(a:number){if(this.inv)return;this.health-=a;this.cameras.main.shake(100,0.01);this.player.setTint(0xff0000);this.time.delayedCall(200,()=>{if(this.player.active)this.player.clearTint();});if(this.health<=0){this.lives--;if(this.lives<=0)this.lose();else{this.health=100;this.inv=true;this.invT=2000;this.player.setTint(0xffd66b);this.player.setPosition(this.cpActive?this.cpActive.x:30,this.cpActive?this.cpActive.y-16:200);this.cameras.main.flash(300,255,255,255);}this.events.emit('ui');}}
    killBoss(){this.bossActive=false;this.boss.destroy();this.score+=500;this.emitP(this.boss.x,this.boss.y,'p_explode',20);this.cameras.main.flash(500,255,215,0);this.float(this.boss.x,this.boss.y-20,'BOSS DEFEATED!','#ffd66b');this.events.emit('ui');}
    win(){this.cameras.main.fadeOut(500,0,0,0);this.time.delayedCall(600,()=>{this.scene.stop('ui');this.scene.start('over',{won:true,score:this.score});});}
    lose(){this.cameras.main.fadeOut(500,0,0,0);this.time.delayedCall(600,()=>{this.scene.stop('ui');this.scene.start('over',{won:false,score:this.score});});}
    emitP(x:number,y:number,tex:string,n:number,tint?:number){this.particles.emitParticleAt(x,y,n);}
    float(x:number,y:number,t:string,c:string){const txt=this.add.text(x,y,t,{fontFamily:'monospace',fontSize:'8px',color:c}).setOrigin(0.5);this.tweens.add({targets:txt,y:y-20,alpha:0,duration:1500,onComplete:()=>txt.destroy()});}
}

// ═══ BOOT SCENE ═══
class BootScene extends Phaser.Scene {
    constructor(){super({key:'boot'})}
    create(){this.add.text(C.W/2,C.H/2-10,'CANDY WORLD',{fontFamily:'monospace',fontSize:'16px',color:'#ff6b9d',stroke:'#1a0a2e',strokeThickness:2}).setOrigin(0.5);this.add.text(C.W/2,C.H/2+12,'Loading...',{fontFamily:'monospace',fontSize:'8px',color:'#ffd66b'}).setOrigin(0.5);this.time.delayedCall(500,()=>this.scene.start('preload'));}
}

// ═══ PRELOAD SCENE ═══
class PreloadScene extends Phaser.Scene {
    constructor(){super({key:'preload'})}
    preload(){genAssets(this);}
    create(){
        this.anims.create({key:'p_idle',frames:[{key:'p_idle'}],frameRate:1,repeat:-1});
        this.anims.create({key:'p_run',frames:[{key:'p_run1'},{key:'p_run2'}],frameRate:8,repeat:-1});
        this.anims.create({key:'p_jump',frames:[{key:'p_jump'}],frameRate:1,repeat:0});
        this.anims.create({key:'p_death',frames:[{key:'p_death'}],frameRate:1,repeat:0});
        this.anims.create({key:'e_walk',frames:[{key:'e_walk1'},{key:'e_idle'},{key:'e_walk2'},{key:'e_idle'}],frameRate:6,repeat:-1});
        const b=this.add.graphics();b.fillStyle(0xff6b9d,1);b.fillRect(C.W/2-60,C.H/2-4,120,8);
        this.add.text(C.W/2,C.H/2+20,'Ready!',{fontFamily:'monospace',fontSize:'10px',color:'#ffd66b'}).setOrigin(0.5);
        this.time.delayedCall(300,()=>this.scene.start('menu'));
    }
}

// ═══ MENU SCENE ═══
class MenuScene extends Phaser.Scene {
    items: Phaser.GameObjects.Text[]=[];sel=0;part!:any;
    constructor(){super({key:'menu'})}
    create(){
        this.add.image(0,0,'bg').setOrigin(0).setScrollFactor(0);
        this.part=this.add.particles(0,0,'p_star',{x:{min:0,max:C.W},y:C.H+10,lifespan:4000,speedY:{min:-30,max:-60},scale:{start:0.5,end:0},alpha:{start:0.6,end:0},frequency:300,tint:[0xff6b9d,0x6bc5ff,0xffd66b,0xb56bff]});
        const t=this.add.text(C.W/2,60,'CANDY\nWORLD',{fontFamily:'monospace',fontSize:'28px',color:'#ff6b9d',stroke:'#4a2c5a',strokeThickness:4,align:'center',lineSpacing:-4}).setOrigin(0.5);
        this.tweens.add({targets:t,y:55,duration:1000,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
        this.add.text(C.W/2,110,'A Sweet Adventure',{fontFamily:'monospace',fontSize:'8px',color:'#ffd66b'}).setOrigin(0.5);
        ['PLAY','CONTINUE','CREDITS'].forEach((l,i)=>this.items.push(this.add.text(C.W/2,140+i*20,l,{fontFamily:'monospace',fontSize:'12px',color:i===0?'#ffd66b':'#fff'}).setOrigin(0.5)));
        this.input.keyboard?.on('keydown-UP',()=>this.chg(-1));this.input.keyboard?.on('keydown-DOWN',()=>this.chg(1));this.input.keyboard?.on('keydown-ENTER',()=>this.sel_());this.input.keyboard?.on('keydown-SPACE',()=>this.sel_());
        this.input.on('pointerdown',()=>{this.sel=0;this.sel_();});
    }
    chg(d:number){this.sel=Phaser.Math.Clamp(this.sel+d,0,this.items.length-1);this.items.forEach((t,i)=>t.setColor(i===this.sel?'#ffd66b':'#fff'));}
    sel_(){if(this.sel===0){this.scene.start('game');this.scene.launch('ui');}else if(this.sel===1){this.scene.start('game');this.scene.launch('ui');}else{const t=this.add.text(C.W/2,C.H-24,'Made with Phaser 3',{fontFamily:'monospace',fontSize:'8px',color:'#ff6b9d'}).setOrigin(0.5);this.tweens.add({targets:t,alpha:0,duration:1500,onComplete:()=>t.destroy()});}}
}

// ═══ UI SCENE ═══
class UIScene extends Phaser.Scene {
    sT!:Phaser.GameObjects.Text;cT!:Phaser.GameObjects.Text;caT!:Phaser.GameObjects.Text;lT!:Phaser.GameObjects.Text;hB!:Phaser.GameObjects.Rectangle;bB!:Phaser.GameObjects.Rectangle;bC!:Phaser.GameObjects.Container;
    constructor(){super({key:'ui'})}
    create(){
        this.sT=this.add.text(6,4,'SCORE: 0',{fontFamily:'monospace',fontSize:'8px',color:'#fff'});
        this.cT=this.add.text(6,14,'COINS: 0',{fontFamily:'monospace',fontSize:'7px',color:'#ffd66b'});
        this.caT=this.add.text(70,14,'CANDY: 0',{fontFamily:'monospace',fontSize:'7px',color:'#ff6b9d'});
        this.lT=this.add.text(C.W-50,4,'LIVES: 3',{fontFamily:'monospace',fontSize:'8px',color:'#ff4444'});
        this.add.rectangle(C.W-56,18,50,5,0x333333).setOrigin(0,0.5);this.hB=this.add.rectangle(C.W-56,18,50,5,0xff4444).setOrigin(0,0.5);
        this.bC=this.add.container(C.W/2,10);this.bC.add(this.add.rectangle(0,0,100,6,0x333333).setOrigin(0.5));this.bB=this.add.rectangle(0,0,100,6,0xff4444).setOrigin(0.5);this.bC.add(this.bB);this.bC.add(this.add.text(0,-8,'SOUR KING',{fontFamily:'monospace',fontSize:'7px',color:'#ff4444'}).setOrigin(0.5));this.bC.setVisible(false);
        this.scene.get('game').events.on('ui',this.up,this);this.time.addEvent({delay:200,callback:this.cb,callbackScope:this,loop:true});this.up();
    }
    up(){const g=this.scene.get('game')as any;if(!g.player)return;this.sT.setText('SCORE: '+g.score);this.cT.setText('COINS: '+g.coins);this.caT.setText('CANDY: '+g.candies);this.lT.setText('LIVES: '+g.lives);const h=Math.max(0,g.health)/100;this.hB.width=50*h;this.hB.fillColor=h>0.5?0x3fb950:h>0.25?0xffd66b:0xff4444;}
    cb(){const g=this.scene.get('game')as any;if(!g.boss)return;if(g.bossActive&&g.bossHP>0){this.bC.setVisible(true);this.bB.width=100*(g.bossHP/100);}else this.bC.setVisible(false);}
}

// ═══ GAME OVER SCENE ═══
class OverScene extends Phaser.Scene {
    constructor(){super({key:'over'})}
    create(d:{won:boolean;score:number}){
        this.cameras.main.fadeIn(500,0,0,0);this.add.rectangle(0,0,C.W,C.H,0x000000,0.8).setOrigin(0);
        this.add.text(C.W/2,C.H/2-40,d.won?'LEVEL COMPLETE!':'GAME OVER',{fontFamily:'monospace',fontSize:'16px',color:d.won?'#3fb950':'#ff4444',stroke:'#000',strokeThickness:2}).setOrigin(0.5);
        this.add.text(C.W/2,C.H/2+15,'Score: '+d.score,{fontFamily:'monospace',fontSize:'12px',color:'#fff'}).setOrigin(0.5);
        const r=this.add.text(C.W/2,C.H/2+45,'[ RETRY ]',{fontFamily:'monospace',fontSize:'10px',color:'#ffd66b'}).setOrigin(0.5).setInteractive({useHandCursor:true});
        r.on('pointerdown',()=>{this.scene.start('game');this.scene.launch('ui');});
        this.input.keyboard?.on('keydown-ENTER',()=>{this.scene.start('game');this.scene.launch('ui');});
    }
}

// ═══ PAUSE SCENE ═══
class PauseScene extends Phaser.Scene {
    constructor(){super({key:'pause'})}
    create(){
        this.add.rectangle(0,0,C.W,C.H,0x000000,0.7).setOrigin(0);
        this.add.text(C.W/2,C.H/2-30,'PAUSED',{fontFamily:'monospace',fontSize:'16px',color:'#ffd66b',stroke:'#000',strokeThickness:2}).setOrigin(0.5);
        const r=this.add.text(C.W/2,C.H/2,'[ RESUME ]',{fontFamily:'monospace',fontSize:'10px',color:'#ffd66b'}).setOrigin(0.5).setInteractive({useHandCursor:true});
        r.on('pointerdown',()=>{this.scene.resume('game');this.scene.stop();});
        this.input.keyboard?.on('keydown-ESC',()=>{this.scene.resume('game');this.scene.stop();});
    }
}

// ═══ START GAME ═══
new Phaser.Game({
    type:Phaser.AUTO,parent:'gc',width:C.W,height:C.H,backgroundColor:'#1a0a2e',pixelArt:true,
    scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},
    physics:{default:'arcade',arcade:{gravity:{x:0,y:C.G},debug:false}},
    scene:[BootScene,PreloadScene,MenuScene,GameScene,UIScene,OverScene,PauseScene]
});
const l=document.getElementById('l');if(l)l.remove();
