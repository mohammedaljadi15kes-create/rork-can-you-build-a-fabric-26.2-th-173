package com.oreportal;

import net.fabricmc.fabric.api.entity.event.v1.ServerLivingEntityEvents;
import net.fabricmc.fabric.api.event.lifecycle.v1.ServerTickEvents;
import net.fabricmc.fabric.api.event.player.UseBlockCallback;
import net.minecraft.core.BlockPos;
import net.minecraft.core.particles.ParticleTypes;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.sounds.SoundEvents;
import net.minecraft.sounds.SoundSource;
import net.minecraft.world.InteractionResult;
import net.minecraft.world.effect.MobEffectInstance;
import net.minecraft.world.effect.MobEffects;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.phys.Vec3;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.Block;

import java.util.Set;

public final class ModEvents {
	private ModEvents() {}

	static void initialize() {
		// Ignite the frame with a Void Crystal.
		UseBlockCallback.EVENT.register((player, world, hand, hitResult) -> {
			ItemStack stack = player.getItemInHand(hand);
			if (!stack.is(ModItems.VOID_CRYSTAL) || !(world instanceof ServerLevel serverWorld)) {
				return InteractionResult.PASS;
			}
			Set<Block> frame = Set.of(ModBlocks.RUBY_BLOCK, ModBlocks.SAPPHIRE_BLOCK, ModBlocks.FROST_BLOCK,
					ModBlocks.SUNSTONE_BLOCK, ModBlocks.MYTHRIL_BLOCK);
			BlockPos clicked = hitResult.getBlockPos();
			if (!frame.contains(world.getBlockState(clicked).getBlock())) {
				return InteractionResult.PASS;
			}
			BlockPos base = findBaseRow(world, clicked);
			if (base == null || !frameValid(world, base)) {
				return InteractionResult.PASS;
			}
			fillInterior(world, base);
			stack.consume(1, player);
			serverWorld.playSound(null, base, SoundEvents.RESPAWN_ANCHOR_CHARGE, SoundSource.BLOCKS, 1f, 0.7f);
			return InteractionResult.SUCCESS;
		});

		ServerTickEvents.END_SERVER_TICK.register(VoidCrawlerSpawner::tick);

		// Voidblade: a quarter of hits teleport the target 3 blocks straight back.
		ServerLivingEntityEvents.AFTER_DAMAGE.register((entity, source, baseDamage, damageTaken, blocked) -> {
			if (blocked || !(source.getEntity() instanceof Player attacker)
					|| !attacker.getItemBySlot(EquipmentSlot.MAINHAND).is(ModItems.VOIDBLADE)
					|| entity.getRandom().nextFloat() >= 0.25f) {
				return;
			}
			Vec3 away = entity.position().subtract(attacker.position()).multiply(1, 0, 1).normalize().scale(3.0);
			entity.randomTeleport(entity.getX() + away.x, entity.getY(), entity.getZ() + away.z, true);
		});

		// Night vision at or below Y 0 with the full Mythril set.
		ServerTickEvents.END_SERVER_TICK.register(server -> {
			for (ServerPlayer player : server.getPlayerList().getPlayers()) {
				boolean fullSet = player.getItemBySlot(EquipmentSlot.HEAD).is(ModItems.MYTHRIL_HELMET)
						&& player.getItemBySlot(EquipmentSlot.CHEST).is(ModItems.MYTHRIL_CHESTPLATE)
						&& player.getItemBySlot(EquipmentSlot.LEGS).is(ModItems.MYTHRIL_LEGGINGS)
						&& player.getItemBySlot(EquipmentSlot.FEET).is(ModItems.MYTHRIL_BOOTS);
				if (fullSet && player.blockPosition().getY() <= 0) {
					player.addEffect(new MobEffectInstance(MobEffects.NIGHT_VISION, 220, 0, true, false));
				}
			}
		});
	}

    /** Finds the left-most block of the 4-wide Ruby base row containing {@code clicked}, or null. */
    private static BlockPos findBaseRow(Level world, BlockPos clicked) {
        for (int dy = 0; dy <= 5; dy++) {
            for (int dx = 0; dx <= 3; dx++) {
                BlockPos start = clicked.offset(-dx, -dy, 0);
                boolean allRuby = true;
                for (int i = 0; i < 4; i++) {
                    if (!world.getBlockState(start.offset(i, 0, 0)).is(ModBlocks.RUBY_BLOCK)) {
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
    private static boolean frameValid(Level world, BlockPos base) {
        BlockPos left = base;
        BlockPos right = base.offset(3, 0, 0);
        for (int row = 1; row <= 4; row++) {
            Block pillar = (row % 2 == 1) ? ModBlocks.FROST_BLOCK : ModBlocks.SAPPHIRE_BLOCK;
            if (!world.getBlockState(left.offset(0, row, 0)).is(pillar)) return false;
            if (!world.getBlockState(right.offset(0, row, 0)).is(pillar)) return false;
        }
        BlockPos cap = base.offset(0, 5, 0);
        return world.getBlockState(cap).is(ModBlocks.SUNSTONE_BLOCK)
                && world.getBlockState(cap.offset(1, 0, 0)).is(ModBlocks.MYTHRIL_BLOCK)
                && world.getBlockState(cap.offset(2, 0, 0)).is(ModBlocks.MYTHRIL_BLOCK)
                && world.getBlockState(cap.offset(3, 0, 0)).is(ModBlocks.SUNSTONE_BLOCK);
    }

    private static void fillInterior(Level world, BlockPos base) {
        for (int row = 1; row <= 4; row++) {
            for (int col = 1; col <= 2; col++) {
                BlockPos pos = base.offset(col, row, 0);
                if (world.isEmptyBlock(pos) || world.getBlockState(pos).canBeReplaced()) {
                    world.setBlock(pos, ModBlocks.ORE_PORTAL.defaultBlockState(), Block.UPDATE_ALL);
                    if (world instanceof ServerLevel serverWorld) {
                        serverWorld.sendParticles(ParticleTypes.PORTAL, pos.getX() + 0.5, pos.getY() + 0.5, pos.getZ() + 0.5, 8, 0.3, 0.3, 0.3, 0.05);
                    }
                }
            }
        }
    }
}
