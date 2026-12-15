package com.oreportal;

import net.minecraft.core.BlockPos;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.entity.EntitySpawnReason;
import net.minecraft.world.level.block.state.BlockState;

import java.util.List;

/** Spawns Void Crawlers in pairs near players in The Hollow Depths (the dimension has no spawn list of its own). */
final class VoidCrawlerSpawner {
	private static final int INTERVAL_TICKS = 100;
	private static final int MAX_NEARBY = 6;
	private static final int LANTERN_RADIUS = 12;

	private VoidCrawlerSpawner() {}

	static void tick(MinecraftServer server) {
		if (server.getTickCount() % INTERVAL_TICKS != 0) {
			return;
		}
		ServerLevel level = server.getLevel(HollowDepthsWorld.HOLLOW_DEPTHS_KEY);
		if (level == null) {
			return;
		}
		for (ServerPlayer player : level.players()) {
			if (player.isSpectator()) {
				continue;
			}
			List<VoidCrawler> nearby = level.getEntitiesOfClass(VoidCrawler.class, player.getBoundingBox().inflate(64));
			if (nearby.size() >= MAX_NEARBY) {
				continue;
			}
			spawnPair(level, player);
		}
	}

	private static void spawnPair(ServerLevel level, ServerPlayer player) {
		for (int attempt = 0; attempt < 20; attempt++) {
			double angle = level.getRandom().nextDouble() * Math.PI * 2;
			double distance = 24 + level.getRandom().nextInt(16);
			int x = (int) (player.getX() + Math.cos(angle) * distance);
			int z = (int) (player.getZ() + Math.sin(angle) * distance);
			int y = (int) player.getY() + level.getRandom().nextInt(33) - 16;
			BlockPos pos = new BlockPos(x, y, z);
			if (!validSpot(level, pos) || nearLight(level, pos)) {
				continue;
			}
			ModEntities.VOID_CRAWLER.spawn(level, pos, EntitySpawnReason.EVENT);
			ModEntities.VOID_CRAWLER.spawn(level, pos.east(), EntitySpawnReason.EVENT);
			return;
		}
	}

	private static boolean validSpot(ServerLevel level, BlockPos pos) {
		BlockState below = level.getBlockState(pos.below());
		return !below.getCollisionShape(level, pos.below()).isEmpty()
				&& level.isEmptyBlock(pos) && level.isEmptyBlock(pos.above())
				&& level.getMaxLocalRawBrightness(pos) <= 7;
	}

	/** Sunstone blocks and Sun Lanterns keep Crawlers from spawning within 12 blocks. */
	private static boolean nearLight(ServerLevel level, BlockPos pos) {
		BlockPos.MutableBlockPos cursor = new BlockPos.MutableBlockPos();
		for (int dx = -LANTERN_RADIUS; dx <= LANTERN_RADIUS; dx++) {
			for (int dy = -LANTERN_RADIUS; dy <= LANTERN_RADIUS; dy++) {
				for (int dz = -LANTERN_RADIUS; dz <= LANTERN_RADIUS; dz++) {
					BlockState state = level.getBlockState(cursor.set(pos.getX() + dx, pos.getY() + dy, pos.getZ() + dz));
					if (state.is(ModBlocks.SUN_LANTERN) || state.is(ModBlocks.SUNSTONE_BLOCK)) {
						return true;
					}
				}
			}
		}
		return false;
	}
}
