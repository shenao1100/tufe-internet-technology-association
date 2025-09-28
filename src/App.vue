<template>
  <div class="min-h-screen flex flex-col">
    <!-- 顶部导航栏 -->
    <NavBar/>
    <!--nav class="fixed top-0 left-0 w-full bg-base-100 bg-opacity-90 z-50 py-4 shadow-md">
      <div class="container mx-auto flex justify-center">
        <img :src="logo" alt="Logo" height="80" width="80">
      </div>
    </nav-->

    <router-view></router-view>

    <Footer/>
  </div>
</template>

<script setup>
import {ref, onMounted, onBeforeUnmount} from 'vue'
import PhotoWall from './components/PhotoWall.vue'
import NavBar from "./common/navBar/NavBar.vue";
import Footer from "./common/footer/Footer.vue";
// 图片资源
const inf1 = new URL('./assets/inf1.png', import.meta.url).href
const inf2 = new URL('./assets/inf2.png', import.meta.url).href
const inf3 = new URL('./assets/inf3.jpeg', import.meta.url).href
const bg = new URL('./assets/bg.png', import.meta.url).href
const qr = new URL('./assets/qr.png', import.meta.url).href

// 打字机效果
const texts = ['ITA-FANS', '网络技术协会', '174-F4N5']
let currentIndex = 0
let currentText = ''
let isDeleting = false
let typingSpeed = 150

const displayText = ref('')

function type() {
  const current = texts[currentIndex]

  if (isDeleting) {
    // 删除字符
    currentText = current.substring(0, currentText.length - 1)
  } else {
    // 添加字符
    currentText = current.substring(0, currentText.length + 1)
  }
  if (currentText === ''){
    currentText = '\n';
  }
  displayText.value = currentText

  // 设置打字速度，删除时快一点
  let delta = typingSpeed
  if (isDeleting) {
    delta /= 2
  }

  // 如果当前文本完整显示，则开始删除
  if (!isDeleting && currentText === current) {
    delta = 1000 // 暂停一下
    isDeleting = true
  } else if (isDeleting && currentText === '\n') {
    isDeleting = false
    currentIndex = (currentIndex + 1) % texts.length
    delta = 500
  }

  setTimeout(type, delta)
}

onMounted(() => {
  setTimeout(type, 1000)
})

// 滚动到内容区域
const content1 = ref(null)
const contact = ref(null)

const scrollToContent = () => {
  content1.value?.scrollIntoView({behavior: 'smooth'})
}

const scrollToContact = () => {
  contact.value?.scrollIntoView({behavior: 'smooth'})
}
</script>

<style>
/* 添加自定义动画 */
@keyframes typewriter {
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
}

.backdrop-blur-strong {
  backdrop-filter: blur(12px);
}
</style>
