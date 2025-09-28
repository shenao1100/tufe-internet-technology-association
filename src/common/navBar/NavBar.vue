<script setup>
import NavItems from "./NavItems.vue";
const logo = new URL('../../assets/logo60.png', import.meta.url).href

</script>

<template>
  <div class="fixed top-0 left-0 z-50 py-4 w-full navbar bg-base-100 shadow-sm">
    <div class="navbar-start">
      <div class="dropdown">
        <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
        </div>
        <NavItems
            tabindex="0"
            class="menu menu-lg dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        </NavItems>
      </div>
      <div class="indicator md:ms-6 ms-0">
        <router-link to="/">
          <span class="indicator-item badge badge-secondary">Fans</span>
          <img :src="logo" alt="Logo" width="85" height="40" class="me-6">
        </router-link>
      </div>

    </div>
    <div class="navbar-center hidden lg:flex">
      <NavItems class="menu menu-horizontal px-1">
      </NavItems>
    </div>
    <div class="navbar-end">
      <!--a class="btn">Button</a-->
      <div class="dropdown">
        <div tabindex="0" role="button" class="btn m-1 fs-3">
          🎨
          <svg
              width="12px"
              height="12px"
              class="inline-block h-2 w-2 fill-current opacity-60"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 2048 2048">
            <path d="M1799 349l242 241-1017 1017L7 590l242-241 775 775 775-775z"></path>
          </svg>
        </div>
        <ul tabindex="0" class="dropdown-content bg-base-300 rounded-box z-1 w-52 p-2 shadow-2xl">
          <li>
            <input
                type="radio"
                name="theme-dropdown"
                class="theme-controller w-full btn btn-sm btn-block btn-ghost justify-start"
                aria-label="默认"
                value="default" />
          </li>
          <li>
            <input
                type="radio"
                name="theme-dropdown"
                class="theme-controller w-full btn btn-sm btn-block btn-ghost justify-start"
                aria-label="复古"
                value="retro" />
          </li>
          <li>
            <input
                type="radio"
                name="theme-dropdown"
                class="theme-controller w-full btn btn-sm btn-block btn-ghost justify-start"
                aria-label="赛博朋克"
                value="cyberpunk" />
          </li>
          <li>
            <input
                type="radio"
                name="theme-dropdown"
                class="theme-controller w-full btn btn-sm btn-block btn-ghost justify-start"
                aria-label="情人节"
                value="valentine" />
          </li>
          <li>
            <input
                type="radio"
                name="theme-dropdown"
                class="theme-controller w-full btn btn-sm btn-block btn-ghost justify-start"
                aria-label="深渊"
                value="abyss" />
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
