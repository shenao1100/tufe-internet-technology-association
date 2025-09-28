<script setup>
const logo = new URL('../../assets/logo60.png', import.meta.url).href

</script>

<template>
  <footer class="footer sm:footer-horizontal bg-base-200 text-base-content p-10 mt-5">
    <aside>
      <img :src="logo" alt="Logo" class="me-6">

      <p>
        <b>ITA Fans 2025</b>
        <br />
        网站代码遵循 MIT 协议开源
        <br/>
        网站文章遵循 CC BY-NC 协议传播
      </p>
    </aside>
    <nav>
      <h6 class="footer-title">网站</h6>
      <router-link to="/about"><a class="link link-hover">关于</a></router-link>
      <a class="link link-hover">开源链接</a>
    </nav>
    <nav>
      <h6 class="footer-title">社团</h6>
      <router-link to="/techDepart"><a class="link link-hover">技术部</a></router-link>
      <router-link to="/designDepart"><a class="link link-hover">设计部</a></router-link>
      <router-link to="/planDepart"><a class="link link-hover">策划部</a></router-link>
      <router-link to="/trophyGroup"><a class="link link-hover">奖杯小组🏆</a></router-link>
    </nav>
    <nav>
      <h6 class="footer-title">成员</h6>
      <router-link to="/departmentPersonal"><a class="link link-hover">部门架构</a></router-link>


    </nav>
  </footer>
</template>

<style scoped>

</style>
