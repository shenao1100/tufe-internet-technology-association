<script setup>
const inf1 = new URL('../../assets/trophy/cert.png', import.meta.url).href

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
            <div class="relative inline-block">
              <!-- 炫光背景 -->
              <span class="absolute inset-0 blur-2xl bg-gradient-to-r
                from-pink-500 via-violet-500 via-cyan-400 to-emerald-400
                opacity-40"></span>

              <!-- 渐变文字 -->
              <span class="relative text-6xl font-extrabold bg-gradient-to-r
                from-pink-400 via-purple-500 via-indigo-400 via-cyan-400 to-emerald-400
                text-transparent bg-clip-text">
                🏆 奖杯小组<br>
                技术与挑战的舞台
              </span>
            </div>
          </h1>
          <del><small>是的只有这个小组的标题有emoji和圣光（</small></del>
          <!-- 小文字 -->
          <p class="text-lg  max-w-xl">
            欢迎新同学的加入！如果你对算法、编程竞赛充满兴趣，渴望在挑战中提升自己，这里就是你的理想舞台
            <br>
            <br>
            奖杯小组专注于<b>各类技术竞赛</b>，为热爱刷题与算法攻关的同学提供专业成长环境
          </p>

          <!-- 绿色说明文字 -->
          <ul class="text-secondary-content max-w-xl text-left list-disc list-inside space-y-2">
            <b>在这里，你将：</b>
            <p>→ 系统训练编程能力，提升竞赛实战水平</p>
            <p>→ 参与团队协作，共同攻克难题，屡获佳绩</p>
            <p>→ 为协会赢得荣誉，同时为自己的简历增添亮点</p>
          </ul>


          <!-- 按钮 -->
          <button class="btn-black-gold">
          如果你渴望在竞赛中挑战极限、收获荣誉，奖杯小组期待你的加入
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
.btn-black-gold {
  display: inline-block;
  padding: .6rem 1.1rem;
  font-size: 1.125rem; /* fs-3 相当 */
  color: #fff;
  background: linear-gradient(90deg, #050505 0%, #2f2f2f 40%, #d4af37 100%);
  border: none;
  border-radius: .5rem;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: transform .12s ease, box-shadow .12s ease;
  box-shadow: 0 4px 12px rgba(0,0,0,0.35);
}

/* 光泽条（hover 时从左到右扫过）*/
.btn-black-gold::after {
  content: "";
  position: absolute;
  top: -50%;
  left: -40%;
  width: 40%;
  height: 200%;
  background: linear-gradient(120deg,
  rgba(255,255,255,0.00) 0%,
  rgba(255,255,255,0.28) 50%,
  rgba(255,255,255,0.00) 100%);
  transform: rotate(25deg);
  transition: left .6s cubic-bezier(.2,.8,.2,1);
  pointer-events: none;
  filter: blur(0.3px);
}

.btn-black-gold:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 26px rgba(0,0,0,0.45);
}
.btn-black-gold:hover::after {
  left: 120%;
}

/* 可选：聚焦样式便于无障碍访问 */
.btn-black-gold:focus {
  outline: 3px solid rgba(212,175,55,0.18);
  outline-offset: 3px;
}
</style>
