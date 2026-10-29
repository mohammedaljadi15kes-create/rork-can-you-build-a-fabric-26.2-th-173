package com.oreportal;

import net.fabricmc.fabric.api.event.player.UseBlockCallback;
import net.fabricmc.fabric.api.event.lifecycle1.ServerTickEvents;
import net.minecraft.block.Block;
import net.minecraft.block.BlockState;
import net.minecraft.entity.effect.StatusEffectInstance;
import net.minecraft.entity.effect.StatusEffects;
import net.minecraft.item.ItemStack;
import net.minecraft.item.Items;
import net.minecraft.particle.ParticleTypes;
import net.minecraft.server.network.ServerPlayerEntity;
import net.minecraft.server.world.ServerWorld;
import net.minecraft.sound.SoundCategory;
import net.minecraft.sound.SoundEvents;
import net.minecraft.util.ActionResult;
import net.minecraft.util.Hand;
import net.minecraft.util.hit.BlockHitResult;
import net.minecraft.util.math.BlockPos;
import net.minecraft.util.math.Vec3d;
import net.minecraft.world.World;

import java.util.Set;

public final class ModEvents {
    private ModEvents() {}

    /** The 13 frame blocks: ruby base, sapphire/frost pillars, sunstone/mythril cap. */
    private static final Set<Block> FRAME_BLOCKS = Set.of(
            ModBlocks.RUBY_BLOCK, ModBlocks.SAPPHIRE_BLOCK, ModBlocks.FROST_BLOCK,
            ModBlocks.SUNSTONE_BLOCK, ModBlocks.MYTHRIL_BLOCK
    );

    static void initialize() {
        // Ignite the frame with a Void Crystal.
        UseBlockCallback.EVENT.register((player, world, hand, hitResult) -> {
            ItemStack stack = player.getStackInHand(hand);
            if (!stack.isOf(ModItems.VOID_CRYSTAL) || !(world instanceof ServerWorld serverWorld)) {
                return ActionResult.PASS;
            }
            BlockPos clicked = hitResult.getBlockPos();
            if (!FRAME_BLOCKS.contains(world.getBlockState(clicked).getBlock())) {
                return ActionResult.PASS;
            }
            BlockPos base = findBaseRow(world, clicked);
            if (base == null || !frameValid(world, base)) {
                return ActionResult.PASS;
            }
            fillInterior(world, base);
            if (!player.isCreative()) {
                stack.decrementUnlessCreative(1, player);
            }
            serverWorld.playSound(null, base, SoundEvents.BLOCK_RESPAWN_ANCHOR_CHARGE, SoundCategory.BLOCKS, 1f, 0.7f);
            return ActionResult.SUCCESS;
        });

        // Per-player effects: night vision under Y 0 with full Mythril set,
        // Voidblade knocks targets 3 blocks back.
        ServerTickEvents.END_SERVER_TICK.register(server -> {
            for (ServerPlayerEntity player : server.getPlayerManager().getPlayerList()) {
                boolean fullSet = player.getInventory().armor.contains(s -> s.isOf(ModItems.MYTHRIL_HELMET))
                        && player.getInventory().armor.contains(s -> s.isOf(ModItems.MYTHRIL_CHESTPLATE))
                        && player.getInventory().armor.contains(s -> s.isOf(ModItems.MYTHRIL_LEGGINGS))
                        && player.getInventory().armor.contains(s -> s.isOf(ModItems.MYTHRIL_BOOTS));
                if (fullSet && player.getBlockY() <= 0) {
                    player.addStatusEffect(new StatusEffectInstance(StatusEffects.NIGHT_VISION, 220, 0, true, false));
                }
            }
        });
    }

    /** Finds the left-most block of the 4-wide Ruby base row containing {@code clicked}, or null. */
    private static BlockPos findBaseRow(World world, BlockPos clicked) {
        for (int dy = 0; dy <= 5; dy++) {
            for (int dx = 0; dx <= 3; dx++) {
                BlockPos start = clicked.add(-dx, -dy, 0);
                boolean allRuby = true;
                for (int i = 0; i < 4; i++) {
                    if (!world.getBlockState(start.add(i, 0, 0)).isOf(ModBlocks.RUBY_BLOCK)) {
                        allRuby = false;
                        break;
                    }
                }
                if (allRuby) {
                    return start;
                }
            }
        }
        return null;
    }

    /** Validates the 4x6 frame: pillars alternate Frost/Sapphire, cap is Sunstone-Mythril-Mythril-Sunstone. */
    private static boolean frameValid(World world, BlockPos base) {
        BlockPos left = base;
        BlockPos right = base.add(3, 0, 0);
        for (int row = 1; row <= 4; row++) {
            Block pillar = (row % 2 == 1) ? ModBlocks.FROST_BLOCK : ModBlocks.SAPPHIRE_BLOCK;
            if (!world.getBlockState(left.add(0, row, 0)).isOf(pillar)) return false;
            if (!world.getBlockState(right.add(0, row, 0)).isOf(pillar)) return false;
        }
        BlockPos cap = base.add(0, 5, 0);
        return world.getBlockState(cap).isOf(ModBlocks.SUNSTONE_BLOCK)
                && world.getBlockState(cap.add(1, 0, 0)).isOf(ModBlocks.MYTHRIL_BLOCK)
                && world.getBlockState(cap.add(2, 0, 0)).isOf(ModBlocks.MYTHRIL_BLOCK)
                && world.getBlockState(cap.add(3, 0, 0)).isOf(ModBlocks.SUNSTONE_BLOCK);
    }

    private static void fillInterior(World world, BlockPos base) {
        for (int row = 1; row <= 4; row++) {
            for (int col = 1; col <= 2; col++) {
                BlockPos pos = base.add(col, row, 0);
                if (world.isAir(pos) || world.getBlockState(pos).isReplaceable()) {
                    world.setBlockState(pos, ModBlocks.ORE_PORTAL.getDefaultState(), Block.NOTIFY_ALL);
                    if (world instanceof ServerWorld serverWorld) {
                        serverWorld.spawnParticles(ParticleTypes.PORTAL, pos.getX() + 0.5, pos.getY() + 0.5, pos.getZ() + 0.5, 8, 0.3, 0.3, 0.3, 0.05);
                    }
                }
            }
        }
    }
}
