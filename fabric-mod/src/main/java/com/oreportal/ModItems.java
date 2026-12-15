package com.oreportal;

import net.fabricmc.fabric.api.creativetab.v1.CreativeModeTabEvents;
import net.minecraft.core.Registry;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceKey;
import net.minecraft.world.item.CreativeModeTabs;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.equipment.ArmorType;

import java.util.function.UnaryOperator;

public final class ModItems {
	private ModItems() {}

	public static final Item RUBY = register("ruby", p -> p);
	public static final Item SAPPHIRE = register("sapphire", p -> p);
	public static final Item FROST_SHARD = register("frost_shard", p -> p);
	public static final Item SUNSTONE = register("sunstone", p -> p);
	public static final Item RAW_MYTHRIL = register("raw_mythril", p -> p);
	public static final Item MYTHRIL_INGOT = register("mythril_ingot", p -> p);
	public static final Item VOID_CRYSTAL = register("void_crystal", Item.Properties::fireResistant);
	public static final Item VOID_SILK = register("void_silk", p -> p);
	public static final Item CRAWLER_EYE = register("crawler_eye", p -> p);
	public static final Item VOID_CRAWLER_SPAWN_EGG = register("void_crawler_spawn_egg", p -> p.spawnEgg(ModEntities.VOID_CRAWLER));
	public static final Item SAPPHIRE_LENS = register("sapphire_lens", p -> p);
	public static final Item PORTAL_KEYSTONE = register("portal_keystone", Item.Properties::fireResistant);

	public static final Item RUBY_SWORD = register("ruby_sword", p -> p.sword(ModToolMaterials.RUBY, 4f, -2.2f));
	public static final Item FROST_PICKAXE = register("frost_pickaxe", p -> p.pickaxe(ModToolMaterials.FROST, 1f, -2.8f));
	public static final Item MYTHRIL_PICKAXE = register("mythril_pickaxe", p -> p.pickaxe(ModToolMaterials.MYTHRIL, 1f, -2.8f));
	public static final Item VOIDBLADE = register("void_sword", p -> p.sword(ModToolMaterials.VOID, 5f, -2.2f).fireResistant());

	public static final Item MYTHRIL_HELMET = register("mythril_helmet", p -> p.humanoidArmor(ModArmorMaterials.MYTHRIL, ArmorType.HELMET));
	public static final Item MYTHRIL_CHESTPLATE = register("mythril_chestplate", p -> p.humanoidArmor(ModArmorMaterials.MYTHRIL, ArmorType.CHESTPLATE));
	public static final Item MYTHRIL_LEGGINGS = register("mythril_leggings", p -> p.humanoidArmor(ModArmorMaterials.MYTHRIL, ArmorType.LEGGINGS));
	public static final Item MYTHRIL_BOOTS = register("mythril_boots", p -> p.humanoidArmor(ModArmorMaterials.MYTHRIL, ArmorType.BOOTS));

	private static Item register(String name, UnaryOperator<Item.Properties> setup) {
		ResourceKey<Item> key = ResourceKey.create(Registries.ITEM, OrePortal.id(name));
		return Registry.register(BuiltInRegistries.ITEM, key, new Item(setup.apply(new Item.Properties().setId(key))));
	}

	static void initialize() {
		CreativeModeTabEvents.modifyOutputEvent(CreativeModeTabs.INGREDIENTS).register(out -> {
			out.accept(RUBY);
			out.accept(SAPPHIRE);
			out.accept(FROST_SHARD);
			out.accept(SUNSTONE);
			out.accept(RAW_MYTHRIL);
			out.accept(MYTHRIL_INGOT);
			out.accept(VOID_CRYSTAL);
			out.accept(VOID_SILK);
			out.accept(CRAWLER_EYE);
		});
		CreativeModeTabEvents.modifyOutputEvent(CreativeModeTabs.SPAWN_EGGS).register(out -> out.accept(VOID_CRAWLER_SPAWN_EGG));
		CreativeModeTabEvents.modifyOutputEvent(CreativeModeTabs.COMBAT).register(out -> {
			out.accept(RUBY_SWORD);
			out.accept(VOIDBLADE);
			out.accept(MYTHRIL_HELMET);
			out.accept(MYTHRIL_CHESTPLATE);
			out.accept(MYTHRIL_LEGGINGS);
			out.accept(MYTHRIL_BOOTS);
		});
		CreativeModeTabEvents.modifyOutputEvent(CreativeModeTabs.TOOLS_AND_UTILITIES).register(out -> {
			out.accept(FROST_PICKAXE);
			out.accept(MYTHRIL_PICKAXE);
			out.accept(SAPPHIRE_LENS);
			out.accept(PORTAL_KEYSTONE);
		});
		CreativeModeTabEvents.modifyOutputEvent(CreativeModeTabs.BUILDING_BLOCKS).register(out -> {
			out.accept(ModBlocks.RUBY_ORE);
			out.accept(ModBlocks.SAPPHIRE_ORE);
			out.accept(ModBlocks.FROST_ORE);
			out.accept(ModBlocks.SUNSTONE_ORE);
			out.accept(ModBlocks.MYTHRIL_ORE);
			out.accept(ModBlocks.VOID_CRYSTAL_ORE);
			out.accept(ModBlocks.RUBY_BLOCK);
			out.accept(ModBlocks.SAPPHIRE_BLOCK);
			out.accept(ModBlocks.FROST_BLOCK);
			out.accept(ModBlocks.SUNSTONE_BLOCK);
			out.accept(ModBlocks.MYTHRIL_BLOCK);
			out.accept(ModBlocks.VOID_BLOCK);
			out.accept(ModBlocks.SUN_LANTERN);
		});
	}
}
