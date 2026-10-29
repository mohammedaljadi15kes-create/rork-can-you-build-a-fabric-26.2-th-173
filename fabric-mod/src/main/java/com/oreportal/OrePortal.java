package com.oreportal;

import net.fabricmc.api.ModInitializer;
import net.fabricmc.fabric.api.biome.api.BiomeModifications;
import net.fabricmc.fabric.api.biome.api.BiomeSelectors;
import net.minecraft.registry.RegistryKey;
import net.minecraft.registry.RegistryKeys;
import net.minecraft.util.Identifier;
import net.minecraft.world.gen.GenerationStep;
import net.minecraft.world.gen.feature.PlacedFeature;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class OrePortal implements ModInitializer {
    public static final String MOD_ID = "oreportal";
    public static final Logger LOGGER = LoggerFactory.getLogger(MOD_ID);

    public static RegistryKey<PlacedFeature> placed(String name) {
        return RegistryKey.of(RegistryKeys.PLACED_FEATURE, id(name));
    }

    public static final RegistryKey<PlacedFeature> PLACED_RUBY = placed("ruby_ore");
    public static final RegistryKey<PlacedFeature> PLACED_SAPPHIRE = placed("sapphire_ore");
    public static final RegistryKey<PlacedFeature> PLACED_FROST = placed("frost_ore");
    public static final RegistryKey<PlacedFeature> PLACED_SUNSTONE = placed("sunstone_ore");
    public static final RegistryKey<PlacedFeature> PLACED_MYTHRIL = placed("mythril_ore");

    public static Identifier id(String path) {
        return Identifier.of(MOD_ID, path);
    }

    @Override
    public void onInitialize() {
        ModBlocks.initialize();
        ModItems.initialize();
        ModEvents.initialize();

        BiomeModifications.addFeature(BiomeSelectors.foundInOverworld(), GenerationStep.Feature.UNDERGROUND_ORES, PLACED_RUBY);
        BiomeModifications.addFeature(BiomeSelectors.foundInOverworld(), GenerationStep.Feature.UNDERGROUND_ORES, PLACED_SAPPHIRE);
        BiomeModifications.addFeature(BiomeSelectors.foundInOverworld(), GenerationStep.Feature.UNDERGROUND_ORES, PLACED_FROST);
        BiomeModifications.addFeature(BiomeSelectors.foundInOverworld(), GenerationStep.Feature.UNDERGROUND_ORES, PLACED_MYTHRIL);
        BiomeModifications.addFeature(BiomeSelectors.foundInTheNether(), GenerationStep.Feature.UNDERGROUND_ORES, PLACED_SUNSTONE);

        LOGGER.info("Ore Portal loaded. The Hollow Depths await.");
    }
}
