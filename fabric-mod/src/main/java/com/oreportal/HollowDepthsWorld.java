package com.oreportal;

import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceKey;
import net.minecraft.world.level.Level;

/** Registry key for The Hollow Depths dimension (JSON-defined under data/oreportal/dimension). */
public final class HollowDepthsWorld {
	private HollowDepthsWorld() {}

	public static final ResourceKey<Level> HOLLOW_DEPTHS_KEY =
			ResourceKey.create(Registries.DIMENSION, OrePortal.id("hollow_depths"));
}
