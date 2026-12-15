package com.oreportal;

import net.minecraft.core.particles.ParticleTypes;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.damagesource.DamageSource;
import net.minecraft.world.effect.MobEffectInstance;
import net.minecraft.world.effect.MobEffects;
import net.minecraft.world.entity.Entity;
import net.minecraft.world.entity.EntityType;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.entity.LivingEntity;
import net.minecraft.world.entity.ai.attributes.AttributeSupplier;
import net.minecraft.world.entity.ai.attributes.Attributes;
import net.minecraft.world.entity.monster.Monster;
import net.minecraft.world.entity.monster.spider.Spider;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.level.Level;
import net.minecraft.world.phys.Vec3;

/** A fast, spider-like hunter from The Hollow Depths. It blinks behind its prey every 6 seconds. */
public class VoidCrawler extends Spider {
	private static final int BLINK_INTERVAL = 120;
	private static final int BLINK_WARNING = 20;
	private int blinkTimer = BLINK_INTERVAL;

	public VoidCrawler(EntityType<? extends Spider> type, Level level) {
		super(type, level);
	}

	public static AttributeSupplier.Builder createCrawlerAttributes() {
		return Monster.createMonsterAttributes()
				.add(Attributes.MAX_HEALTH, 30.0)
				.add(Attributes.ATTACK_DAMAGE, 6.0)
				.add(Attributes.MOVEMENT_SPEED, 0.36)
				.add(Attributes.FOLLOW_RANGE, 32.0);
	}

	@Override
	public void aiStep() {
		super.aiStep();
		if (!(level() instanceof ServerLevel server)) {
			return;
		}
		LivingEntity target = getTarget();
		if (target == null || !target.isAlive()) {
			blinkTimer = BLINK_INTERVAL;
			return;
		}
		blinkTimer--;
		if (blinkTimer == BLINK_WARNING) {
			// The warning: violet sparks a second before it blinks.
			server.sendParticles(ParticleTypes.PORTAL, getX(), getY() + 0.5, getZ(), 24, 0.4, 0.3, 0.4, 0.3);
		}
		if (blinkTimer <= 0) {
			blinkTimer = BLINK_INTERVAL;
			if (distanceToSqr(target) > 16.0) {
				blinkBehind(target);
			}
		}
	}

	private void blinkBehind(LivingEntity target) {
		Vec3 back = target.getLookAngle().multiply(1, 0, 1).normalize().scale(-2.0);
		randomTeleport(target.getX() + back.x, target.getY(), target.getZ() + back.z, true);
	}

	@Override
	public boolean doHurtTarget(ServerLevel level, Entity target) {
		float damage = (float) getAttributeValue(Attributes.ATTACK_DAMAGE);
		if (target instanceof Player player && wearsFullMythril(player)) {
			damage *= 0.7f;
		}
		boolean hit = target.hurtServer(level, damageSources().mobAttack(this), damage);
		if (hit && target instanceof LivingEntity living) {
			living.addEffect(new MobEffectInstance(MobEffects.DARKNESS, 60, 0, false, false), this);
		}
		return hit;
	}

	@Override
	public boolean hurtServer(ServerLevel level, DamageSource source, float amount) {
		// Crawler Bane: Ruby Swords deal +1 damage.
		if (source.getDirectEntity() instanceof Player attacker
				&& attacker.getItemBySlot(EquipmentSlot.MAINHAND).is(ModItems.RUBY_SWORD)) {
			amount += 1.0f;
		}
		return super.hurtServer(level, source, amount);
	}

	static boolean wearsFullMythril(Player player) {
		return player.getItemBySlot(EquipmentSlot.HEAD).is(ModItems.MYTHRIL_HELMET)
				&& player.getItemBySlot(EquipmentSlot.CHEST).is(ModItems.MYTHRIL_CHESTPLATE)
				&& player.getItemBySlot(EquipmentSlot.LEGS).is(ModItems.MYTHRIL_LEGGINGS)
				&& player.getItemBySlot(EquipmentSlot.FEET).is(ModItems.MYTHRIL_BOOTS);
	}
}
