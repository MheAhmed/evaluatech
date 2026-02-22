<template>
  <div class="skeleton-wrapper mb-3">
    <div class="skeleton-title mb-2"></div>
    <div class="skeleton-text"></div>
    <div class="skeleton-text w-75"></div>
  </div>
</template>

<style scoped>
.skeleton-wrapper { width: 100%; }
.skeleton-title { height: 24px; background: #2a2e3a; border-radius: 4px; }
.skeleton-text { height: 12px; background: #2a2e3a; border-radius: 4px; margin-bottom: 8px; }

.light-mode .skeleton-title, .light-mode .skeleton-text {
  background: #e0e0e0;
}


.skeleton-title, .skeleton-text {
  background: linear-gradient(90deg, #2a2e3a 25%, #3a3f4b 50%, #2a2e3a 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>