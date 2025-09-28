<template>
  <div class="absolute inset-0 overflow-hidden">
    <!-- 四行照片墙 -->
    <div
        v-for="(row, index) in photoRows"
        :key="index"
        class="flex w-[200%]"
        :class="index % 2 === 0 ? 'animate-scroll-left' : 'animate-scroll-right'"
    >
      <!-- 原始一份 -->
      <div v-for="(photo, photoIndex) in row" :key="photoIndex" class="img-box">
        <img :src="photo" alt="Gallery image" class="img-item" />
      </div>
      <!-- 复制一份实现无缝 -->
      <div v-for="(photo, photoIndex) in row" :key="`dup-${photoIndex}`" class="img-box">
        <img :src="photo" alt="Gallery image" class="img-item" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const photos = ref([])
for (let i = 1; i <= 6; i++) {
  photos.value.push(new URL(`../assets/${i}.jpg`, import.meta.url).href)
}

const photoRows = ref([])
onMounted(() => {
  for (let i = 0; i < 4; i++) {
    photoRows.value.push(photos.value.slice(0, 6))
  }
})
</script>

<style scoped>
/* 滚动动画 */
.animate-scroll-left {
  animation: scroll-left 20s linear infinite;
}
.animate-scroll-right {
  animation: scroll-right 20s linear infinite;
}
@keyframes scroll-left {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}
@keyframes scroll-right {
  0% {
    transform: translateX(-50%);
  }
  100% {
    transform: translateX(0);
  }
}

/* 图片容器：默认电脑端一行6张 */
.img-box {
  flex: 0 0 calc(100% / 6);
  padding: 0px;
}
.img-item {
  width: 100%;
  aspect-ratio: 4 / 3; /* 保持比例，不被压缩 */
  object-fit: cover;
  display: block;
  border-radius: 4px;
}

/* 手机端：一行3张，避免挤压 */
@media (max-width: 768px) {
  .img-box {
    flex: 0 0 calc(100% / 3);
  }
}
</style>
