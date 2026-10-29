package com.oreportal;

import net.minecraft.item.ArmorItem;
import net.minecraft.item.ArmorMaterial;
import net.minecraft.item.Items;
import net.minecraft.registry.Registries;
import net.minecraft.registry.Registry;
import net.minecraft.registry.RegistryKey;
import net.minecraft.registry.RegistryKeys;
import net.minecraft.registry.entry.RegistryEntry;
import net.minecraft.sound.SoundEvents;
import net.minecraft.util.Identifier;

import java.util.EnumMap;
import java.util.List;

/**
 * Mythril armor material.
 *
 * NOTE: ArmorMaterial became a record around 1.21.x (protection EnumMap,
 * enchantability, equip sound, repair item supplier, layers, toughness,
 * knockback resistance). If 26.2's mappings differ, adjust here.
 */
public final class ModArmorMaterials {
    private ModArmorMaterials() {}

    public static final RegistryEntry<ArmorMaterial> MYTHRIL = register("mythril");

    private static RegistryEntry<ArmorMaterial> register(String id) {
        Identifier identifier = OrePortal.id(id);
        RegistryKey<ArmorMaterial> key = RegistryKey.of(RegistryKeys.ARMOR_MATERIAL, identifier);

        EnumMap<ArmorItem.Type, Integer> defense = new EnumMap<>(ArmorItem.Type.class);
        defense.put(ArmorItem.Type.BOOTS, 3);
        defense.put(ArmorItem.Type.LEGGINGS, 6);
        defense.put(ArmorItem.Type.CHESTPLATE, 8);
        defense.put(ArmorItem.Type.HELMET, 3);
        defense.put(ArmorItem.Type.BODY, 8);

        ArmorMaterial material = new ArmorMaterial(
                defense,
                16,
                SoundEvents.ITEM_ARMOR_EQUIP_DIAMOND,
                () -> Items.DIAMOND,
                List.of(new ArmorMaterial.Layer(identifier)),
                3.0f,
                0.1f
        );
        return Registry.registerReference(Registries.ARMOR_MATERIAL, key, material);
    }
}
