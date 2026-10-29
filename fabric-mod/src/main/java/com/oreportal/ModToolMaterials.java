package com.oreportal;

import net.minecraft.item.ToolMaterial;
import net.minecraft.registry.RegistryKeys;
import net.minecraft.registry.tag.BlockTags;
import net.minecraft.registry.tag.ItemTags;
import net.minecraft.registry.tag.TagKey;

/**
 * Tool materials for the mod's tools.
 *
 * NOTE: the ToolMaterial record changed shape several times around 1.21.x
 * (field order and the "incorrect for" tag were renamed). If 26.2's mappings
 * differ, adjust the constructor fields here — the intent is, in order:
 * durability, mining speed, attack-damage bonus, enchantability,
 * the "blocks this tool can't efficiently mine" tag, and the repair-items tag.
 */
public final class ModToolMaterials {
    private ModToolMaterials() {}

    private static final TagKey<Block> INCORRECT_FOR_RUBY =
            TagKey.of(RegistryKeys.BLOCK, OrePortal.id("incorrect_for_ruby_tool"));

    public static final ToolMaterial RUBY = new ToolMaterial(
            550, 7.0f, 2.0f, 12, INCORRECT_FOR_RUBY, ItemTags.IRON_TOOL_MATERIALS);

    public static final ToolMaterial FROST = new ToolMaterial(
            900, 8.0f, 2.5f, 14, BlockTags.INCORRECT_FOR_DIAMOND_TOOL, ItemTags.DIAMOND_TOOL_MATERIALS);

    public static final ToolMaterial MYTHRIL = new ToolMaterial(
            1800, 9.0f, 3.5f, 16, BlockTags.INCORRECT_FOR_NETHERITE_TOOL, ItemTags.DIAMOND_TOOL_MATERIALS);

    public static final ToolMaterial VOID = new ToolMaterial(
            2400, 10.0f, 4.0f, 18, BlockTags.INCORRECT_FOR_NETHERITE_TOOL, ItemTags.NETHERITE_TOOL_MATERIALS);
}
