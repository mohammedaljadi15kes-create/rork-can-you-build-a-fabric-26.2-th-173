package com.oreportal;

import net.minecraft.core.BlockPos;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.entity.Entity;
import net.minecraft.world.entity.InsideBlockEffectApplier;
import net.minecraft.world.level.BlockGetter;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.phys.shapes.CollisionContext;
import net.minecraft.world.phys.shapes.Shapes;
import net.minecraft.world.phys.shapes.VoxelShape;

import java.util.Set;

/** The ignited portal interior: moves players between the Overworld and The Hollow Depths. */
public class OrePortalBlock extends Block {
	private static final int COOLDOWN_TICKS = 100;

	public OrePortalBlock(Properties properties) {
		super(properties);
	}

	@Override
	protected VoxelShape getShape(BlockState state, BlockGetter level, BlockPos pos, CollisionContext context) {
		return Shapes.block();
	}

	@Override
	protected void entityInside(BlockState state, Level level, BlockPos pos, Entity entity,
			InsideBlockEffectApplier effects, boolean isPrecise) {
		if (!(level instanceof ServerLevel serverLevel) || !(entity instanceof ServerPlayer player)) {
			return;
		}
		if (player.isOnPortalCooldown()) {
			player.setPortalCooldown(COOLDOWN_TICKS);
			return;
		}

		ServerLevel target;
		if (serverLevel.dimension() == Level.OVERWORLD) {
			target = serverLevel.getServer().getLevel(HollowDepthsWorld.HOLLOW_DEPTHS_KEY);
		} else if (serverLevel.dimension() == HollowDepthsWorld.HOLLOW_DEPTHS_KEY) {
			target = serverLevel.getServer().getLevel(Level.OVERWORLD);
		} else {
			return;
		}
		if (target == null) {
			return;
		}

		player.setPortalCooldown(COOLDOWN_TICKS);
		BlockPos landing = ReturnPortal.arrive(target, pos);
		player.teleportTo(target, landing.getX() + 0.5, landing.getY(), landing.getZ() + 0.5,
				Set.of(), player.getYRot(), player.getXRot(), true);
	}
}
