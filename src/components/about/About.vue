<template>
  <section class="relative min-h-screen flex flex-col md:flex-row items-center justify-center gap-6 p-4 pt-30">

    <div class="card w-full max-w-sm md:w-96 shadow-lg
                bg-gradient-to-br from-indigo-100 via-pink-100 to-yellow-100
                text-gray-800">
      <figure class="p-4">
        <img :src="logo" alt="LOGO" class="rounded-lg" />
      </figure>
      <div class="card-body p-4">
        <h2 class="card-title text-lg md:text-xl font-semibold">ITA Fans</h2>
        <p class="text-sm md:text-base">ITA Fans是一个对所有人开放，开源的第三方网站</p>
        <p class="text-sm md:text-base">Logo有修改</p>
        <p class="text-sm md:text-base">地址: <b>https://github.com/shenao1100/tufe-internet-technology-association</b></p>
        <div class="card-actions justify-end mt-2">
          <a href="https://github.com/shenao1100/tufe-internet-technology-association">
            <button class="btn btn-primary btn-sm md:btn-md">Github</button>
          </a>
        </div>
      </div>
    </div>

    <div class="card w-full max-w-sm md:w-96 shadow-lg
                bg-gradient-to-br from-green-100 via-cyan-100 to-blue-100
                text-gray-800">
      <figure class="p-4">
        <img :src="avatar" alt="LOGO" class="rounded-lg" />
      </figure>
      <div class="card-body p-4">
        <h2 class="card-title text-lg md:text-xl font-semibold">NTG</h2>
        <p class="text-sm md:text-base">网站作者</p>
        <p class="text-sm md:text-base">E-Mail: <b>ntgtech20060605@gmail.com</b></p>

        <!--div class="card-actions justify-end mt-2">
          <a href="https://github.com/shenao1100">
            <button class="btn btn-primary btn-sm md:btn-md">Github</button>
          </a>
        </div-->
      </div>
    </div>

  </section>
</template>


<script setup>
const logo = new URL('../../assets/logo60.png', import.meta.url).href
const avatar = new URL('../../assets/about/img.png', import.meta.url).href
</script>
