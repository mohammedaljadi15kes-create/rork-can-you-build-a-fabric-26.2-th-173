package com.oreportal;

import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceKey;
import net.minecraft.sounds.SoundEvents;
import net.minecraft.tags.TagKey;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.equipment.ArmorMaterial;
import net.minecraft.world.item.equipment.ArmorType;
import net.minecraft.world.item.equipment.EquipmentAssets;

import java.util.Map;

public final class ModArmorMaterials {
	private ModArmorMaterials() {}

	private static final TagKey<Item> REPAIRS_MYTHRIL =
			TagKey.create(Registries.ITEM, OrePortal.id("repairs_mythril"));

	public static final ArmorMaterial MYTHRIL = new ArmorMaterial(
			35,
			Map.of(ArmorType.BOOTS, 3, ArmorType.LEGGINGS, 6, ArmorType.CHESTPLATE, 8, ArmorType.HELMET, 3, ArmorType.BODY, 8),
			16,
			SoundEvents.ARMOR_EQUIP_DIAMOND,
			3.0f,
			0.1f,
			REPAIRS_MYTHRIL,
			ResourceKey.create(EquipmentAssets.ROOT_ID, OrePortal.id("mythril")));
}
