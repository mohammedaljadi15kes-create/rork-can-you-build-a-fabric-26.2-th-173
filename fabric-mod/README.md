# Ore Portal (Fabric mod source)

Fabric mod for **Minecraft 26.2**: six new ores, an ore-built portal, The Hollow Depths dimension, Mythril armor and tools, and a Voidblade.

## Install (play)

1. Install Minecraft 26.2 with **Fabric Loader 0.20 or newer** and **Fabric API for 26.2**.
2. Use **Java 25**.
3. Put the `oreportal-1.0.0.jar` file (not the one ending in `-sources`) in your `mods` folder.

Each push to this repository is built by GitHub Actions. Open the latest run on the **Actions** tab and download the `oreportal-jar` file at the bottom.

## Build it yourself

You need JDK 25, Gradle 9.8 or newer and an internet connection:

```bash
cd fabric-mod
gradle build        # the jar lands in build/libs/
gradle runServer    # starts a test server
```

## Getting to The Hollow Depths

1. **Find Void Crystal Ore.** It is rare and generates very deep in the Overworld (Y -64 to -60). Mine it with a diamond pickaxe or better; the Mythril Pickaxe works.
2. **Build the frame.** It is 4 wide and 6 tall, and must run east to west: Ruby base, Frost and Sapphire pillars alternating, and a cap of Sunstone, Mythril, Mythril, Sunstone.
3. **Light it.** Right-click any frame block with a Void Crystal.
4. **Step in.** You arrive in The Hollow Depths beside a return portal, made of deepslate tiles so it cannot be mined for free gem blocks. Stepping into it takes you back beside your original portal.

## What's in the mod

- **Ores:** Ruby, Sapphire, Frost, Mythril, Void Crystal (Overworld) and Sunstone (Nether), with matching storage blocks, plus the Sun Lantern and Void Block.
- **Tools and weapons:** Ruby Sword, Frost Pickaxe, Mythril Pickaxe and Voidblade.
- **Mythril armor:** wearing the full set gives night vision at or below Y 0 and reduces Void Crawler damage.
- **Void Crawler:** a fast hostile mob in The Hollow Depths. It blinks behind you every 6 seconds and gives you Darkness. Sun Lanterns and Sunstone Blocks stop it spawning nearby, Ruby Swords do +1 damage to it, and the full Mythril set cuts its damage by 30%. It drops Void Silk, Crawler Eyes and sometimes a Void Crystal.
- **Voidblade:** a quarter of hits send the target flying 3 blocks back.
- **Hollow Depths:** a dimension defined in `data/oreportal/dimension*`, using vanilla Overworld terrain for now.

## Known limits

- This version has been built and started on a test server, but not played through in game.
- The portal only works when the frame runs east to west, and it stays lit if the frame is broken.
- The Voidblade knockback is new and untested in game.
- The Mythril armor uses vanilla diamond armor textures. Item and block textures are 16x16 placeholders and need real pixel art.
- The Void Crawler uses the vanilla spider model with a dark skin and has no spawn egg yet (use `/summon oreportal:void_crawler`).
- Arriving in The Hollow Depths for the first time clears a small area for the return portal.
