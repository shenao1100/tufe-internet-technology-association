<script setup>
const inf1 = new URL('../../assets/old_logo.png', import.meta.url).href

</script>

<template>
  <section
      ref="content1"
      class="py-20 md:py-32 container mx-auto px-4"
  >
    <div class="flex flex-col md:flex-row items-center gap-12">
      <div class="md:w-1/2">
        <div class="min-h-screen flex flex-col items-center justify-center text-center space-y-6">
    <!-- 大标题 -->
    <h1 class="text-5xl font-extrabold">
    <span class="bg-gradient-to-r from-red-500 via-orange-400 via-yellow-400 via-green-400 via-blue-500 via-indigo-500 to-purple-600 text-transparent bg-clip-text">
      设计部<br />
      创意与美感的舞台
    </span>
    </h1>

    <!-- 小文字 -->
    <p class="text-lg  max-w-xl">
      欢迎新同学的加入！如果你对色彩、构图、视觉表达充满热情，这里就是你大展身手的地方。无论是初学者还是有经验的设计爱好者，设计部都会为你提供学习与成长的机会
      <br>
      <br>
      设计部专注于 视觉创意，承担 海报设计、视频剪辑、UI美化 等工作。这里不仅是艺术灵感的起点，也是将创意转化为现实作品的实践场
    </p>

    <!-- 绿色说明文字 -->
          <ul class="text-secondary-content max-w-xl text-left list-disc list-inside space-y-2">
            <b>在这里，你将收获：</b>
            <p>→ 系统的培训与实践机会，提升审美与设计能力</p>
            <p>→ 参与校园活动的视觉设计，让作品走进大家的视野</p>
            <p>→ 与技术、策划等部门协作，让创意为成果加分</p>
          </ul>


          <!-- 按钮 -->
    <button class="btn  fs-3 btn-accent text-[#ffffff] bg-lime-400 border-none hover:bg-lime-500">
      如果你热爱设计，期待用创意点亮校园生活，设计部期待你的加入
    </button>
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
</template>

<style scoped>

</style>
