<script setup lang="ts">
import ProfileHero from './components/ProfileHero.vue';
import StatsGrid from './components/StatsGrid.vue';
import BalanceSection from './components/BalanceSection.vue';
import SecuritySection from './components/SecuritySection.vue';
</script>

<template>
  <div class="min-h-screen bg-background p-4 md:p-8 font-sans text-white">
    <div class="max-w-7xl mx-auto space-y-6">

      <!-- Top Section -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto">
        <!-- Left Column: Profile Card -->
        <div class="lg:col-span-5 h-full">
          <ProfileHero />
        </div>

        <!-- Right Column: Stats & Games -->
        <div class="lg:col-span-7 h-full">
          <StatsGrid />
        </div>
      </div>

      <!-- Middle Section: Balance -->
      <BalanceSection />

      <!-- Bottom Section: Content Area (Security) -->
      <SecuritySection />

    </div>
  </div>
</template>
