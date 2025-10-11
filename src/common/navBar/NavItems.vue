<template>
  <ul>
    <router-link to="/"><li><b>主页</b></li></router-link>
    <router-link to="/techDepart"><li><b>技术部</b></li></router-link>
    <router-link to="/designDepart"><li><b>设计部</b></li></router-link>
    <router-link to="/planDepart"><li><b>策划部</b></li></router-link>
    <router-link to="/trophyGroup"><li><b>奖杯小组🏆</b></li></router-link>
    <router-link to="/departmentPersonal"><li><b>部门架构</b></li></router-link>
    <router-link to="/about"><li><b>关于</b></li></router-link>
    <li>
      <details>
        <summary><b>更多</b></summary>
        <ul>
          <router-link to="/document"><li><a style="min-width: 20vw">历年面试题下载</a></li></router-link>
          <router-link to="/enroll2025"><li><a style="min-width: 20vw">2025年技术部录取名单</a></li></router-link>
        </ul>
      </details>
    </li>
  </ul>
</template>
<script setup lang="ts">
</script>
