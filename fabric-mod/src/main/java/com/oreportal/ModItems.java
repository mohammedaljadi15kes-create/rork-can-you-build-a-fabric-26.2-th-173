package com.oreportal;

import net.fabricmc.fabric.api.itemgroup.v1.ItemGroupEvents;
import net.minecraft.item.ArmorItem;
import net.minecraft.item.Item;
import net.minecraft.item.ItemGroups;
import net.minecraft.item.PickaxeItem;
import net.minecraft.item.SwordItem;
import net.minecraft.registry.Registries;
import net.minecraft.registry.Registry;
import net.minecraft.registry.RegistryKey;
import net.minecraft.registry.RegistryKeys;
import net.minecraft.util.Identifier;

public final class ModItems {
    private ModItems() {}

    // Gems, shards, raws, ingots
    public static final Item RUBY = register("ruby", new Item.Settings());
    public static final Item SAPPHIRE = register("sapphire", new Item.Settings());
    public static final Item FROST_SHARD = register("frost_shard", new Item.Settings());
    public static final Item SUNSTONE = register("sunstone", new Item.Settings());
    public static final Item RAW_MYTHRIL = register("raw_mythril", new Item.Settings());
    public static final Item MYTHRIL_INGOT = register("mythril_ingot", new Item.Settings());
    public static final Item VOID_CRYSTAL = register("void_crystal", new Item.Settings().fireproof());
    public static final Item SAPPHIRE_LENS = register("sapphire_lens", new Item.Settings());
    public static final Item PORTAL_KEYSTONE = register("portal_keystone", new Item.Settings().fireproof());

    // Tools
    public static final Item RUBY_SWORD = register("ruby_sword",
            new SwordItem(ModToolMaterials.RUBY, 4f, -2.2f, new Item.Settings()));
    public static final Item FROST_PICKAXE = register("frost_pickaxe",
            new PickaxeItem(ModToolMaterials.FROST, 1f, -2.8f, new Item.Settings()));
    public static final Item MYTHRIL_PICKAXE = register("mythril_pickaxe",
            new PickaxeItem(ModToolMaterials.MYTHRIL, 1f, -2.8f, new Item.Settings()));
    public static final Item VOIDBLADE = register("void_sword",
            new SwordItem(ModToolMaterials.VOID, 5f, -2.2f, new Item.Settings().fireproof()));

    // Armor
    public static final Item MYTHRIL_HELMET = register("mythril_helmet",
            new ArmorItem(ModArmorMaterials.MYTHRIL, ArmorItem.Type.HELMET, new Item.Settings()));
    public static final Item MYTHRIL_CHESTPLATE = register("mythril_chestplate",
            new ArmorItem(ModArmorMaterials.MYTHRIL, ArmorItem.Type.CHESTPLATE, new Item.Settings()));
    public static final Item MYTHRIL_LEGGINGS = register("mythril_leggings",
            new ArmorItem(ModArmorMaterials.MYTHRIL, ArmorItem.Type.LEGGINGS, new Item.Settings()));
    public static final Item MYTHRIL_BOOTS = register("mythril_boots",
            new ArmorItem(ModArmorMaterials.MYTHRIL, ArmorItem.Type.BOOTS, new Item.Settings()));

    private static Item register(String name, Item.Settings settings) {
        Identifier id = OrePortal.id(name);
        RegistryKey<Item> key = RegistryKey.of(RegistryKeys.ITEM, id);
        Item item = new Item(settings.registryKey(key));
        Registry.register(Registries.ITEM, key, item);
        return item;
    }

    private static Item register(String name, Item item) {
        Identifier id = OrePortal.id(name);
        RegistryKey<Item> key = RegistryKey.of(RegistryKeys.ITEM, id);
        // Wrap already-constructed tool/armor items under the right key.
        Item registered = new Item(((Item.Settings) item.getSettings()).registryKey(key));
        Registry.register(Registries.ITEM, key, registered);
        return registered;
    }

    static void initialize() {
        ItemGroupEvents.modifyEntriesEvent(ItemGroups.NATURAL).accept(entries -> {
            entries.add(RUBY);
            entries.add(SAPPHIRE);
            entries.add(FROST_SHARD);
            entries.add(SUNSTONE);
            entries.add(RAW_MYTHRIL);
            entries.add(MYTHRIL_INGOT);
            entries.add(VOID_CRYSTAL);
        });
        ItemGroupEvents.modifyEntriesEvent(ItemGroups.COMBAT).accept(entries -> {
            entries.add(RUBY_SWORD);
            entries.add(VOIDBLADE);
            entries.add(MYTHRIL_HELMET);
            entries.add(MYTHRIL_CHESTPLATE);
            entries.add(MYTHRIL_LEGGINGS);
            entries.add(MYTHRIL_BOOTS);
        });
        ItemGroupEvents.modifyEntriesEvent(ItemGroups.TOOLS).accept(entries -> {
            entries.add(FROST_PICKAXE);
            entries.add(MYTHRIL_PICKAXE);
            entries.add(SAPPHIRE_LENS);
            entries.add(PORTAL_KEYSTONE);
        });
    }
}
