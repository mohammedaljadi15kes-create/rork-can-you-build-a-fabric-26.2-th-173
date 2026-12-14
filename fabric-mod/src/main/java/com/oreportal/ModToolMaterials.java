package com.oreportal;

import net.minecraft.core.registries.Registries;
import net.minecraft.tags.BlockTags;
import net.minecraft.tags.ItemTags;
import net.minecraft.tags.TagKey;
import net.minecraft.world.item.ToolMaterial;
import net.minecraft.world.level.block.Block;

public final class ModToolMaterials {
	private ModToolMaterials() {}

	private static final TagKey<Block> INCORRECT_FOR_RUBY =
			TagKey.create(Registries.BLOCK, OrePortal.id("incorrect_for_ruby_tool"));

	public static final ToolMaterial RUBY = new ToolMaterial(INCORRECT_FOR_RUBY, 550, 7.0f, 2.0f, 12, ItemTags.IRON_TOOL_MATERIALS);
	public static final ToolMaterial FROST = new ToolMaterial(BlockTags.INCORRECT_FOR_DIAMOND_TOOL, 900, 8.0f, 2.5f, 14, ItemTags.DIAMOND_TOOL_MATERIALS);
	public static final ToolMaterial MYTHRIL = new ToolMaterial(BlockTags.INCORRECT_FOR_NETHERITE_TOOL, 1800, 9.0f, 3.5f, 16, ItemTags.DIAMOND_TOOL_MATERIALS);
	public static final ToolMaterial VOID = new ToolMaterial(BlockTags.INCORRECT_FOR_NETHERITE_TOOL, 2400, 10.0f, 4.0f, 18, ItemTags.NETHERITE_TOOL_MATERIALS);
}
