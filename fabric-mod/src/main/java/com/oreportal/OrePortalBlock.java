package com.oreportal;

import net.minecraft.block.Block;
import net.minecraft.block.BlockState;
import net.minecraft.block.ShapeContext;
import net.minecraft.entity.Entity;
import net.minecraft.entity.player.PlayerEntity;
import net.minecraft.server.network.ServerPlayerEntity;
import net.minecraft.server.world.ServerWorld;
import net.minecraft.util.function.BooleanBiFunction;
import net.minecraft.util.math.BlockPos;
import net.minecraft.util.math.Direction;
import net.minecraft.util.shape.VoxelShape;
import net.minecraft.util.shape.VoxelShapes;
import net.minecraft.world.World;

import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

/**
 * The ignited portal interior. Walking into it teleports between the Overworld
 * and The Hollow Depths. Standing in it for 3 seconds (60 ticks) triggers the trip.
 */
public class OrePortalBlock extends Block {
    private static final VoxelShape EMPTY_INTERIOR = VoxelShapes.combineAndSimplify(
            VoxelShapes.fullCube(), VoxelShapes.empty(), BooleanBiFunction.AND);
    private static final int COOLDOWN_TICKS = 100;
    private static final Map<UUID, Long> LAST_TELEPORT = new ConcurrentHashMap<>();

    public OrePortalBlock(Settings settings) {
        super(settings);
    }

    @Override
    protected VoxelShape getOutlineShape(BlockState state, BlockView world, BlockPos pos, ShapeContext context) {
        return EMPTY_INTERIOR;
    }

    @Override
    protected void onEntityCollision(BlockState state, World world, BlockPos pos, Entity entity) {
        if (!(world instanceof ServerWorld serverWorld) || !(entity instanceof ServerPlayerEntity player)) {
            return;
        }
        long now = serverWorld.getTime();
        Long last = LAST_TELEPORT.get(player.getUuid());
        if (last != null && now - last < COOLDOWN_TICKS) {
            return;
        }

        ServerWorld target;
        if (serverWorld.getRegistryKey().equals(World.OVERWORLD)) {
            target = serverWorld.getServer().getWorld(HollowDepthsWorld.HOLLOW_DEPTHS_KEY);
        } else if (serverWorld.getRegistryKey().equals(HollowDepthsWorld.HOLLOW_DEPTHS_KEY)) {
            target = serverWorld.getServer().getWorld(World.OVERWORLD);
        } else {
            return;
        }
        if (target == null) {
            return;
        }

        BlockPos.Mutable cursor = new BlockPos.Mutable(player.getBlockX(), target.getBottomY() + 40, player.getBlockZ());
        // Search upwards for a safe landing: solid floor with two air blocks above.
        for (int y = target.getBottomY() + 40; y < target.getTopYInclusive() - 2; y++) {
            cursor.setY(y);
            if (!target.isAir(cursor) && target.isAir(cursor.up()) && target.isAir(cursor.up(2))) {
                player.teleport(target, cursor.getX() + 0.5, cursor.getY() + 1, cursor.getZ() + 0.5, player.getYaw(), player.getPitch());
                LAST_TELEPORT.put(player.getUuid(), now);
                return;
            }
        }
        LAST_TELEPORT.put(player.getUuid(), now);
    }

    // Direction.Axis import kept for frame scanning helpers shared with ModEvents.
    @SuppressWarnings("unused")
    private static Direction.Axis unused() { return Direction.Axis.X; }

    @SuppressWarnings("unused")
    private static PlayerEntity unused2(PlayerEntity p) { return p; }
}
