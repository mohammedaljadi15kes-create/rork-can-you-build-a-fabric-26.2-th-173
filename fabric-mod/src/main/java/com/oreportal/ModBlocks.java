package com.oreportal;

import net.minecraft.core.Registry;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.Identifier;
import net.minecraft.resources.ResourceKey;
import net.minecraft.util.valueproviders.UniformInt;
import net.minecraft.world.item.BlockItem;
import net.minecraft.world.item.Item;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.DropExperienceBlock;
import net.minecraft.world.level.block.SoundType;
import net.minecraft.world.level.block.state.BlockBehaviour;
import net.minecraft.world.level.material.MapColor;

import java.util.function.Function;

public final class ModBlocks {
	private ModBlocks() {}

	public static final Block RUBY_ORE = ore("ruby_ore", 2, 5, MapColor.COLOR_RED, 3.0f, SoundType.STONE, 0);
	public static final Block SAPPHIRE_ORE = ore("sapphire_ore", 2, 5, MapColor.COLOR_BLUE, 3.0f, SoundType.STONE, 0);
	public static final Block FROST_ORE = ore("frost_ore", 1, 3, MapColor.ICE, 3.5f, SoundType.STONE, 0);
	public static final Block SUNSTONE_ORE = ore("sunstone_ore", 1, 3, MapColor.COLOR_ORANGE, 3.5f, SoundType.BASALT, 7);
	public static final Block MYTHRIL_ORE = ore("mythril_ore", 3, 7, MapColor.COLOR_CYAN, 4.5f, SoundType.DEEPSLATE, 0);
	public static final Block VOID_CRYSTAL_ORE = ore("void_crystal_ore", 4, 9, MapColor.COLOR_PURPLE, 5.0f, SoundType.AMETHYST, 5);

	public static final Block RUBY_BLOCK = storage("ruby_block", MapColor.COLOR_RED, 4.0f, SoundType.STONE, 0);
	public static final Block SAPPHIRE_BLOCK = storage("sapphire_block", MapColor.COLOR_BLUE, 4.0f, SoundType.STONE, 0);
	public static final Block FROST_BLOCK = storage("frost_block", MapColor.ICE, 3.0f, SoundType.AMETHYST, 0);
	public static final Block SUNSTONE_BLOCK = storage("sunstone_block", MapColor.COLOR_ORANGE, 3.5f, SoundType.STONE, 15);
	public static final Block MYTHRIL_BLOCK = storage("mythril_block", MapColor.COLOR_CYAN, 5.0f, SoundType.STONE, 0);
	public static final Block VOID_BLOCK = storage("void_block", MapColor.COLOR_PURPLE, 4.0f, SoundType.AMETHYST, 4);
	public static final Block SUN_LANTERN = storage("sun_lantern", MapColor.COLOR_ORANGE, 2.0f, SoundType.STONE, 15);

	public static final Block ORE_PORTAL = register("ore_portal", OrePortalBlock::new,
			BlockBehaviour.Properties.of().mapColor(MapColor.COLOR_PURPLE).noCollision().noOcclusion()
					.lightLevel(s -> 11).strength(-1.0f, 3600000.0f).sound(SoundType.AMETHYST), false);

	private static Block ore(String name, int minXp, int maxXp, MapColor color, float strength, SoundType sound, int light) {
		return register(name, p -> new DropExperienceBlock(UniformInt.of(minXp, maxXp), p),
				BlockBehaviour.Properties.of().mapColor(color).requiresCorrectToolForDrops()
						.strength(strength, strength).sound(sound).lightLevel(s -> light), true);
	}

	private static Block storage(String name, MapColor color, float strength, SoundType sound, int light) {
		return register(name, Block::new,
				BlockBehaviour.Properties.of().mapColor(color).requiresCorrectToolForDrops()
						.strength(strength, strength + 1.0f).sound(sound).lightLevel(s -> light), true);
	}

	private static Block register(String name, Function<BlockBehaviour.Properties, Block> factory,
			BlockBehaviour.Properties properties, boolean withItem) {
		Identifier id = OrePortal.id(name);
		ResourceKey<Block> key = ResourceKey.create(Registries.BLOCK, id);
		Block block = Registry.register(BuiltInRegistries.BLOCK, key, factory.apply(properties.setId(key)));
		if (withItem) {
			ResourceKey<Item> itemKey = ResourceKey.create(Registries.ITEM, id);
			Registry.register(BuiltInRegistries.ITEM, itemKey,
					new BlockItem(block, new Item.Properties().setId(itemKey).useBlockDescriptionPrefix()));
		}
		return block;
	}

	static void initialize() {
	}
}
