package com.oreportal;

import net.fabricmc.fabric.api.object.builder.v1.entity.FabricDefaultAttributeRegistry;
import net.minecraft.core.Registry;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceKey;
import net.minecraft.world.entity.EntityType;
import net.minecraft.world.entity.MobCategory;

public final class ModEntities {
	private ModEntities() {}

	private static final ResourceKey<EntityType<?>> VOID_CRAWLER_KEY =
			ResourceKey.create(Registries.ENTITY_TYPE, OrePortal.id("void_crawler"));

	public static final EntityType<VoidCrawler> VOID_CRAWLER = Registry.register(BuiltInRegistries.ENTITY_TYPE, VOID_CRAWLER_KEY,
			EntityType.Builder.of(VoidCrawler::new, MobCategory.MONSTER)
					.sized(1.4f, 0.9f)
					.eyeHeight(0.65f)
					.clientTrackingRange(8)
					.build(VOID_CRAWLER_KEY));

	static void initialize() {
		FabricDefaultAttributeRegistry.register(VOID_CRAWLER, VoidCrawler.createCrawlerAttributes());
	}
}
