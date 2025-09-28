<script setup>

import PhotoWall from "../PhotoWall.vue";


import {ref, onMounted, onBeforeUnmount} from 'vue'
// 图片资源
const inf1 = new URL('../../assets/index/1.jpg', import.meta.url).href
const inf2 = new URL('../../assets/index/2.jpg', import.meta.url).href
const inf3 = new URL('../../assets/index/3.jpeg', import.meta.url).href
const inf4 = new URL('../../assets/index/4.png', import.meta.url).href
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

<template>
  <!-- 欢迎区域 -->
  <section class="relative h-screen flex items-center justify-center overflow-hidden">
    <PhotoWall/>
    <div class="absolute inset-0">

      <!-- 左右模糊渐变 -->
      <div class="absolute inset-0 backdrop-blur-md" style="
       -webkit-mask-image: linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,1) 100%);
       mask-image: linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,1) 100%);
       -webkit-mask-repeat: no-repeat;
       mask-repeat: no-repeat;
       -webkit-mask-size: 100% 100%;
       mask-size: 100% 100%;
        ">
        <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/70"></div>
      </div>
    </div>

    <div class="container mx-auto px-4 z-10 text-left">
      <h1 class="text-5xl md:text-7xl font-bold mb-8">
        <span class="text-[#ffffff]">欢迎来到</span>
        <br>
        <span class="bg-clip-text text-transparent bg-gradient-to-r from-[#ef4312] to-[#d700e8]">
            {{ displayText }}&nbsp;
          </span>
      </h1>
      <div class="ml-8 mx-auto px-4 z-10 container">
          <span class="text-xl md:w-1/2 font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-[#07d1a9] to-[#04c0d8]" >
            “融网汇智，协行致远”
            <br>
            十佳社团，竞赛、项目样样行！
            <br>
            技术交流+实践，让每个成员都更强！
            <br>
            汇聚互联网狂热者，一起探索技术无限可能！
          </span>
      </div>
      <br>
      <div class="flex flex-row md:flex-row justify-left gap-6">
        <!--button
            @click="scrollToContent"
            class="shine-effect btn btn-lg rounded-full px-8 py-4 flex items-center gap-2 text-[#323232]"
            style="background: white"
        >
          <span>继续</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button-->
        <button
            @click="scrollToContent"
            class="btn btn-lg rounded-full px-8 py-4 flex items-center gap-2 text-[#323232] bg-gradient-to-r from-[#07d1a9] to-[#04c0d8]"
            style="background-color: #007dfe; border: none;"
        >
          <span>继续</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <!--path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /-->
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>

    </div>
  </section>


  <div role="alert" class="alert alert-warning container mx-auto my-5">
    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
    <span>此网站正在迁移，期间可能有较多修改</span>
  </div>



  <!-- 内容区域0 -->
  <section
      ref="content1"
      class="py-20 md:py-32 container mx-auto px-4"
  >
    <div class="flex flex-col md:flex-row items-center gap-12">
      <div class="md:w-1/2">
        <h2 class="text-3xl md:text-5xl font-bold mb-6 text-primary">启新程</h2>
        <div class="ml-8">
          <p class="text-xl mb-4 text-accent">ITA Fans是一个第三方用爱发电的网站，由社团内对技术充满热情的人所编写与维护</p>
          <div class="h-2 w-32 bg-gradient-to-r from-[#07d1a9] to-[#04c0d8] rounded-full mb-4"></div>
          <p class="text-lg opacity-80">
            氦！(。・∀・)ノ
            <br>
            欢迎您来到ITA Fans
            <br>
            这是一个用于分享社团动态和文章的独立网站
            <br>
            鉴于很多学弟学妹初来乍到，建造了此网站用于解惑
            <br>
            如果您也对技术抱有热情，或者想要学习到一些知识，欢迎加入我们！

          </p>
        </div>
      </div>
      <div class="md:w-1/2">
        <img
            :src="inf1"
            alt="Image Copyright: lbm"
            class="rounded-2xl shadow-2xl w-full max-w-lg mx-auto transform transition-transform duration-500 hover:scale-105"
        >
      </div>
    </div>
  </section>




  <!-- 内容区域0 -->
  <section class="py-20 md:py-32 container mx-auto px-4 bg-base-200 bg-opacity-50 rounded-3xl">

    <div class="flex flex-col md:flex-row items-center gap-12">
      <div class="md:w-1/2 order-2 md:order-1">
        <img
            :src="inf2"
            alt="Information 2"
            class="rounded-2xl shadow-2xl w-full max-w-lg mx-auto transform transition-transform duration-500 hover:scale-105"
        >
      </div>
      <div class="md:w-1/2 order-1 md:order-2">
        <h2 class="text-3xl md:text-5xl font-bold mb-6 text-primary">技能培训</h2>
        <div class="ml-8">
          <p class="text-xl mb-4 text-accent">动手实战，玩转前沿技术</p>
          <div class="h-2 w-32 bg-gradient-to-r from-[#07d1a9] to-[#04c0d8] rounded-full mb-4"></div>
          <p class="text-lg opacity-80">
            技术部带你玩转网站开发和程序设计，硬核技能轻松掌握！<br>
            Python小组实战项目、AI小组玩转智能科技，一起动手做！<br>
            网协大讲堂开讲，校内高手传授干货经验，涨知识不停歇！<br>
          </p>
        </div>
      </div>
    </div>
  </section>



  <!-- 内容区域0 -->
  <section
      class="py-20 md:py-32 container mx-auto px-4"
  >
    <div class="flex flex-col md:flex-row items-center gap-12">
      <div class="md:w-1/2">
        <h2 class="text-3xl md:text-5xl font-bold mb-6 text-primary">自我展示</h2>
        <div class="ml-8">
          <p class="text-xl mb-4 text-accent">创意展示，技术争锋，全员发光</p>
          <div class="h-2 w-32 bg-gradient-to-r from-[#07d1a9] to-[#04c0d8] rounded-full mb-4"></div>
          <p class="text-lg opacity-80">
            不管你是小白还是高手，这里都有舞台让你发光！<br>
            设计部提供UI、视频、海报等创意平台，秀出你的才华！<br>
            推送小组+新媒体运营，作品直接亮相全校，曝光率满分！<br>
            编程达人可以参与竞赛和项目，斩获荣誉、积累实战经验！<br>

          </p>
        </div>
      </div>
      <div class="md:w-1/2">
        <img
            :src="inf3"
            alt="Image Copyright: lbm"
            class="rounded-2xl shadow-2xl w-full max-w-lg mx-auto transform transition-transform duration-500 hover:scale-105"
        >
      </div>
    </div>
  </section>





  <!-- 内容区域0 -->
  <section class="py-20 md:py-32 container mx-auto px-4 bg-base-200 bg-opacity-50 rounded-3xl">

    <div class="flex flex-col md:flex-row items-center gap-12">
      <div class="md:w-1/2 order-2 md:order-1">
        <img
            :src="inf4"
            alt="Information 2"
            class="rounded-2xl shadow-2xl w-full max-w-lg mx-auto transform transition-transform duration-500 hover:scale-105"
        >
      </div>
      <div class="md:w-1/2 order-1 md:order-2">
        <h2 class="text-3xl md:text-5xl font-bold mb-6 text-primary">人脉拓展</h2>
        <div class="ml-8">
          <p class="text-xl mb-4 text-accent">跨界合作，服务自身，共赢成长</p>
          <div class="h-2 w-32 bg-gradient-to-r from-[#07d1a9] to-[#04c0d8] rounded-full mb-4"></div>
          <p class="text-lg opacity-80">
            跨年级跨专业组队，结识更多小伙伴，拓展人脉！<br>
            与策划、技术、设计部协作，沟通和团队能力双提升！<br>
            参加电脑义诊等活动，服务师生，收获认可与友谊！<br>
          </p>
        </div>
      </div>
    </div>
  </section>


</template>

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
