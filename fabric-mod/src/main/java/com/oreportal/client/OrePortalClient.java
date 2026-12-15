package com.oreportal.client;

import com.oreportal.ModEntities;
import net.fabricmc.api.ClientModInitializer;
import net.minecraft.client.renderer.entity.EntityRenderers;

public class OrePortalClient implements ClientModInitializer {
	@Override
	public void onInitializeClient() {
		EntityRenderers.register(ModEntities.VOID_CRAWLER, VoidCrawlerRenderer::new);
	}
}
