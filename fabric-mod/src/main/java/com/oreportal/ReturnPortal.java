package com.oreportal;

import net.minecraft.core.BlockPos;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.levelgen.Heightmap;

/** Finds the portal waiting on the other side, or builds a return portal in The Hollow Depths. */
final class ReturnPortal {
	private static final int SEARCH_RADIUS = 16;

	private ReturnPortal() {}

	/** Returns the position where the arriving player's feet should be. */
	static BlockPos arrive(ServerLevel target, BlockPos from) {
		BlockPos existing = find(target, from);
		if (existing != null) {
			return beside(target, existing);
		}

		target.getChunk(from.getX() >> 4, from.getZ() >> 4);
		int surface = target.getHeight(Heightmap.Types.MOTION_BLOCKING_NO_LEAVES, from.getX(), from.getZ());
		if (surface <= target.getMinY() + 1) {
			surface = 65;
		}

		// Never build in the Overworld, so nothing a player made there gets overwritten.
		if (target.dimension() != HollowDepthsWorld.HOLLOW_DEPTHS_KEY) {
			return new BlockPos(from.getX(), surface, from.getZ());
		}

		int floor = Math.min(surface - 1, target.getMaxY() - 6);
		BlockPos base = new BlockPos(from.getX() - 1, floor, from.getZ());
		build(target, base);
		return base.offset(1, 1, 1);
	}

	/** The closest portal column in range, at its lowest block. */
	private static BlockPos find(ServerLevel level, BlockPos from) {
		BlockPos best = null;
		double bestDistance = Double.MAX_VALUE;
		BlockPos.MutableBlockPos cursor = new BlockPos.MutableBlockPos();
		for (int dx = -SEARCH_RADIUS; dx <= SEARCH_RADIUS; dx++) {
			for (int dz = -SEARCH_RADIUS; dz <= SEARCH_RADIUS; dz++) {
				for (int y = level.getMinY(); y <= level.getMaxY(); y++) {
					cursor.set(from.getX() + dx, y, from.getZ() + dz);
					if (level.getBlockState(cursor).is(ModBlocks.ORE_PORTAL)) {
						double distance = dx * dx + dz * dz;
						if (distance < bestDistance) {
							bestDistance = distance;
							best = cursor.immutable();
						}
						break;
					}
				}
			}
		}
		return best;
	}

	private static BlockPos beside(ServerLevel level, BlockPos portal) {
		for (BlockPos side : new BlockPos[] {portal.south(), portal.north(), portal.east(), portal.west()}) {
			if (level.getBlockState(side).getCollisionShape(level, side).isEmpty()
					&& level.getBlockState(side.above()).getCollisionShape(level, side.above()).isEmpty()
					&& !level.getBlockState(side).is(ModBlocks.ORE_PORTAL)
					&& !level.getBlockState(side.below()).getCollisionShape(level, side.below()).isEmpty()) {
				return side;
			}
		}
		// No safe spot beside it: arrive inside. The portal cooldown stops an instant trip back.
		return portal;
	}

	/** A 4x6 frame of deepslate tiles, so it cannot be mined for free gem blocks. */
	private static void build(ServerLevel level, BlockPos base) {
		for (int x = 0; x < 4; x++) {
			for (int z = -1; z <= 1; z++) {
				level.setBlock(base.offset(x, 0, z), Blocks.DEEPSLATE_TILES.defaultBlockState(), Block.UPDATE_ALL);
				for (int y = 1; y <= 5; y++) {
					level.setBlock(base.offset(x, y, z), Blocks.AIR.defaultBlockState(), Block.UPDATE_ALL);
				}
			}
			level.setBlock(base.offset(x, 5, 0), Blocks.DEEPSLATE_TILES.defaultBlockState(), Block.UPDATE_ALL);
		}
		for (int y = 1; y <= 4; y++) {
			level.setBlock(base.offset(0, y, 0), Blocks.DEEPSLATE_TILES.defaultBlockState(), Block.UPDATE_ALL);
			level.setBlock(base.offset(3, y, 0), Blocks.DEEPSLATE_TILES.defaultBlockState(), Block.UPDATE_ALL);
			level.setBlock(base.offset(1, y, 0), ModBlocks.ORE_PORTAL.defaultBlockState(), Block.UPDATE_ALL);
			level.setBlock(base.offset(2, y, 0), ModBlocks.ORE_PORTAL.defaultBlockState(), Block.UPDATE_ALL);
		}
	}
}
