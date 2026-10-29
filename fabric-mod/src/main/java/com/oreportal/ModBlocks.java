package com.oreportal;

import net.minecraft.block.AbstractBlock;
import net.minecraft.block.Block;
import net.minecraft.block.ExperienceDroppingBlock;
import net.minecraft.block.MapColor;
import net.minecraft.block.Sounds;
import net.minecraft.item.BlockItem;
import net.minecraft.item.Item;
import net.minecraft.registry.Registries;
import net.minecraft.registry.Registry;
import net.minecraft.registry.RegistryKey;
import net.minecraft.registry.RegistryKeys;
import net.minecraft.sound.BlockSoundGroup;
import net.minecraft.util.Identifier;
import net.minecraft.util.math.intprovider.UniformIntProvider;

import java.util.function.Function;

public final class ModBlocks {
    private ModBlocks() {}

    // Ores
    public static final Block RUBY_ORE = register("ruby_ore",
            s -> new ExperienceDroppingBlock(UniformIntProvider.create(2, 5), s),
            AbstractBlock.Settings.create().mapColor(MapColor.TERRACOTTA_RED).requiresTool().strength(3.0f, 3.0f).sounds(BlockSoundGroup.STONE));
    public static final Block SAPPHIRE_ORE = register("sapphire_ore",
            s -> new ExperienceDroppingBlock(UniformIntProvider.create(2, 5), s),
            AbstractBlock.Settings.create().mapColor(MapColor.BLUE).requiresTool().strength(3.0f, 3.0f).sounds(BlockSoundGroup.STONE));
    public static final Block FROST_ORE = register("frost_ore",
            s -> new ExperienceDroppingBlock(UniformIntProvider.create(1, 3), s),
            AbstractBlock.Settings.create().mapColor(MapColor.PALE_BLUE).requiresTool().strength(3.5f, 3.5f).sounds(BlockSoundGroup.STONE));
    public static final Block SUNSTONE_ORE = register("sunstone_ore",
            s -> new ExperienceDroppingBlock(UniformIntProvider.create(1, 3), s),
            AbstractBlock.Settings.create().mapColor(MapColor.ORANGE).requiresTool().strength(3.5f, 3.5f)
                    .sounds(BlockSoundGroup.BASALT).luminance(s -> 7));
    public static final Block MYTHRIL_ORE = register("mythril_ore",
            s -> new ExperienceDroppingBlock(UniformIntProvider.create(3, 7), s),
            AbstractBlock.Settings.create().mapColor(MapColor.CYAN).requiresTool().strength(4.5f, 4.5f).sounds(BlockSoundGroup.DEEPSLATE));
    public static final Block VOID_CRYSTAL_ORE = register("void_crystal_ore",
            s -> new ExperienceDroppingBlock(UniformIntProvider.create(4, 9), s),
            AbstractBlock.Settings.create().mapColor(MapColor.PURPLE).requiresTool().strength(5.0f, 6.0f).sounds(BlockSoundGroup.AMETHYST_BLOCK)
                    .luminance(s -> 5));

    // Storage / portal frame blocks
    public static final Block RUBY_BLOCK = register("ruby_block", Block::new,
            AbstractBlock.Settings.create().mapColor(MapColor.TERRACOTTA_RED).requiresTool().strength(4.0f, 4.5f).sounds(BlockSoundGroup.STONE));
    public static final Block SAPPHIRE_BLOCK = register("sapphire_block", Block::new,
            AbstractBlock.Settings.create().mapColor(MapColor.BLUE).requiresTool().strength(4.0f, 4.5f).sounds(BlockSoundGroup.STONE));
    public static final Block FROST_BLOCK = register("frost_block", Block::new,
            AbstractBlock.Settings.create().mapColor(MapColor.PALE_BLUE).requiresTool().strength(3.0f, 3.5f).sounds(BlockSoundGroup.AMETHYST_BLOCK));
    public static final Block SUNSTONE_BLOCK = register("sunstone_block", Block::new,
            AbstractBlock.Settings.create().mapColor(MapColor.ORANGE).requiresTool().strength(3.5f, 4.0f).sounds(BlockSoundGroup.STONE)
                    .luminance(s -> 15));
    public static final Block MYTHRIL_BLOCK = register("mythril_block", Block::new,
            AbstractBlock.Settings.create().mapColor(MapColor.CYAN).requiresTool().strength(5.0f, 6.0f).sounds(BlockSoundGroup.STONE));
    public static final Block VOID_BLOCK = register("void_block", Block::new,
            AbstractBlock.Settings.create().mapColor(MapColor.PURPLE).requiresTool().strength(4.0f, 6.0f).sounds(BlockSoundGroup.AMETHYST_BLOCK)
                    .luminance(s -> 4));
    public static final Block SUN_LANTERN = register("sun_lantern", Block::new,
            AbstractBlock.Settings.create().mapColor(MapColor.ORANGE).requiresTool().strength(2.0f).sounds(BlockSoundGroup.STONE)
                    .luminance(s -> 15));

    // The portal itself
    public static final Block ORE_PORTAL = register("ore_portal",
            OrePortalBlock::new,
            AbstractBlock.Settings.create().mapColor(MapColor.PURPLE).noCollision().nonOpaque()
                    .luminance(s -> 11).strength(-1.0f, 3600000.0f).sounds(BlockSoundGroup.AMETHYST_BLOCK), false);

    private static Block register(String name, Function<AbstractBlock.Settings, Block> factory, AbstractBlock.Settings settings) {
        return register(name, factory, settings, true);
    }

    private static Block register(String name, Function<AbstractBlock.Settings, Block> factory, AbstractBlock.Settings settings, boolean withItem) {
        Identifier id = OrePortal.id(name);
        RegistryKey<Block> key = RegistryKey.of(RegistryKeys.BLOCK, id);
        Block block = factory.apply(settings.registryKey(key));
        Registry.register(Registries.BLOCK, key, block);
        if (withItem) {
            RegistryKey<Item> itemKey = RegistryKey.of(RegistryKeys.ITEM, id);
            Registry.register(Registries.ITEM, itemKey, new BlockItem(block, new Item.Settings().registryKey(itemKey)));
        }
        return block;
    }

    static void initialize() {
        // Static initializers run on first access from the mod entrypoint.
    }
}
