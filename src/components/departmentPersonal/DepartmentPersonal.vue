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
                核心团队
                <br>
                组织架构
              </span>
            </div>
          </h1>
          <img
              :src="inf1"
              alt="Image Copyright: lbm"
              class="rounded-2xl shadow-2xl w-full max-w-lg mx-auto transform transition-transform duration-500 "
          >

        </div>
      </div>
      <div class="md:w-1/2">
        <div class="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          <!-- 会长 -->
          <div class="card bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 shadow-lg">
            <div class="card-body">
              <h2 class="card-title text-purple-800">会长</h2>
              <p class="text-gray-700">李怡昕</p>
            </div>
          </div>

          <!-- 常务会长 -->
          <div class="card bg-gradient-to-r from-yellow-100 via-green-100 to-teal-100 shadow-lg">
            <div class="card-body">
              <h2 class="card-title text-green-800">常务会长</h2>
              <p class="text-gray-700">邹明琪</p>
            </div>
          </div>

          <!-- 执行会长 -->
          <div class="card bg-gradient-to-r from-purple-100 via-pink-100 to-orange-100 shadow-lg">
            <div class="card-body">
              <h2 class="card-title text-pink-800">执行会长</h2>
              <p class="text-gray-700">刘耀元</p>
            </div>
          </div>

          <!-- 副会 -->
          <div class="card bg-gradient-to-r from-blue-100 via-cyan-100 to-green-100 shadow-lg">
            <div class="card-body">
              <h2 class="card-title text-blue-800">副会</h2>
              <p class="text-gray-700">李尚霖</p>
            </div>
          </div>

          <!-- 技术部部长 -->
          <div class="card bg-gradient-to-r from-pink-50 via-purple-50 to-indigo-50 shadow-lg">
            <div class="card-body">
              <h2 class="card-title text-indigo-800">技术部部长</h2>
              <p class="text-gray-700">朱浩男</p>
            </div>
          </div>

          <!-- 技术部副部长 -->
          <div class="card bg-gradient-to-r from-yellow-50 via-green-50 to-teal-50 shadow-lg">
            <div class="card-body">
              <h2 class="card-title text-teal-800">技术部副部长</h2>
              <p class="text-gray-700">申奥</p>
            </div>
          </div>

          <!-- 策划部部长 -->
          <div class="card bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 shadow-lg">
            <div class="card-body">
              <h2 class="card-title text-orange-800">策划部部长</h2>
              <p class="text-gray-700">肖艳楠</p>
            </div>
          </div>

          <!-- 策划部副部长 -->
          <div class="card bg-gradient-to-r from-cyan-50 via-blue-50 to-purple-50 shadow-lg">
            <div class="card-body">
              <h2 class="card-title text-blue-800">策划部副部长</h2>
              <p class="text-gray-700">白思彤</p>
            </div>
          </div>

          <!-- 设计部部长 -->
          <div class="card bg-gradient-to-r from-pink-50 via-purple-50 to-yellow-50 shadow-lg">
            <div class="card-body">
              <h2 class="card-title text-yellow-800">设计部部长</h2>
              <p class="text-gray-700">李若曦</p>
            </div>
          </div>

          <!-- 设计部副部长 -->
          <div class="card bg-gradient-to-r from-green-50 via-teal-50 to-cyan-50 shadow-lg">
            <div class="card-body">
              <h2 class="card-title text-teal-800">设计部副部长</h2>
              <p class="text-gray-700">范雯钰</p>
            </div>
          </div>
        </div>



      </div>
    </div>
  </section>

</template>

<script setup>
const inf1 = new URL('../../assets/department/1.jpg', import.meta.url).href

</script>
