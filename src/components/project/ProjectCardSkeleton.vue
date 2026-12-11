<template>
  <div class="sk" aria-hidden="true">
    <div class="skeleton cover"></div>
    <div class="skeleton line w70"></div>
    <div class="skeleton line"></div>
    <div class="skeleton line w40"></div>
  </div>
</template>

<style scoped>
.sk {
  display: grid;
  gap: var(--space-3);
  padding-top: 26px;
}
.cover {
  aspect-ratio: 16 / 9;
}
.line {
  height: 14px;
}
.w70 {
  width: 70%;
  height: 20px;
}
.w40 {
  width: 40%;
}
</style>
