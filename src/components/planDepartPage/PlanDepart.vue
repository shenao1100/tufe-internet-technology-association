<script setup>
const inf1 = new URL('../../assets/plan/1.jpg', import.meta.url).href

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
    <span class="bg-gradient-to-r
  from-pink-300
  via-fuchsia-400
  via-purple-400
  via-indigo-400
  via-sky-400
  via-teal-300
  to-lime-300
  text-transparent bg-clip-text">
      策划部<br />
      灵感与智慧的舞台
    </span>
    </h1>

    <!-- 小文字 -->
    <p class="text-lg  max-w-xl">
      欢迎新同学的加入！如果你喜欢出谋划策，善于交流表达，或者想提升组织协调能力，那么策划部会是你理想的选择。这里不仅是创意的源泉，更是推动协会发展的“大脑”
      <br>
      <br>
      策划部主要负责 活动策划、新媒体运营、对外联络 等工作。在这里，你既能锻炼 文案撰写与表达能力，也能提升 活动组织与沟通协调技巧
    </p>

    <!-- 绿色说明文字 -->
          <ul class="text-secondary-content max-w-xl text-left list-disc list-inside space-y-2">
            <b>加入我们，你将：</b>
            <p>→ 参与校园活动的策划全过程，从创意到落地</p>
            <p>→ 操盘新媒体平台，让协会的声音传得更远</p>
            <p>→ 在合作与交流中积累经验，收获人脉与成长</p>
          </ul>


          <!-- 按钮 -->
    <button class="btn  fs-3 btn-accent text-[#ffffff] bg-lime-400 border-none hover:bg-lime-500">
      如果你想让创意落地、让声音被听见，就来策划部吧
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
