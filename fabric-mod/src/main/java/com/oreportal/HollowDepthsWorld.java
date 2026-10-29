package com.oreportal;

import net.minecraft.registry.RegistryKey;
import net.minecraft.registry.RegistryKeys;
import net.minecraft.world.World;

/** Registry key for The Hollow Depths dimension (JSON-defined under data/oreportal/dimension). */
public final class HollowDepthsWorld {
    private HollowDepthsWorld() {}

    public static final RegistryKey<World> HOLLOW_DEPTHS_KEY =
            RegistryKey.of(RegistryKeys.WORLD, OrePortal.id("hollow_depths"));
}
