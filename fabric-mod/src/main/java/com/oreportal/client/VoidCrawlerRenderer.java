package com.oreportal.client;

import com.oreportal.OrePortal;
import com.oreportal.VoidCrawler;
import net.minecraft.client.renderer.entity.EntityRendererProvider;
import net.minecraft.client.renderer.entity.SpiderRenderer;
import net.minecraft.client.renderer.entity.state.LivingEntityRenderState;
import net.minecraft.resources.Identifier;

/** Draws the Void Crawler with the vanilla spider model and a dark violet skin. */
public class VoidCrawlerRenderer extends SpiderRenderer<VoidCrawler> {
	private static final Identifier TEXTURE = OrePortal.id("textures/entity/void_crawler.png");

	public VoidCrawlerRenderer(EntityRendererProvider.Context context) {
		super(context);
	}

	@Override
	public Identifier getTextureLocation(LivingEntityRenderState state) {
		return TEXTURE;
	}
}
