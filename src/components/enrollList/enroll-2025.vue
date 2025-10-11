<script setup>
const dataTech = [
  ["陈玥淇", "数字经济2501"],
  ["丁正霖", "软件2501"],
  ["龚明亮", "计科2502"],
  ["李金成", "软件2501"],
  ["梁晶晶", "数学2502"],
  ["罗航宇", "计科2501"],
  ["全成泰", "计算2501"],
  ["撒文文", "软件2502"],
  ["宋海乐", "计算2501"],
  ["孙佳旭", "金融2503"],
  ["谭钞", "数据2501"],
  ["唐润月", "数字经济2502"],
  ["王焌萌", "计算2501"],
  ["王励玮", "软件2501"],
  ["肖宇航", "软件2501"],
  ["杨汉鹰", "金数2501"],
  ["张天宇", "计算2501"],
  ["周茜", "计科2502"],
  ["周泽彬", "软件2502"],
  ["周之玮", "计算2501"],
  ["庄奕熙", "软件2502"],
]
</script>

<template>
  <section
      ref="content1"
      class="py-20 container mx-auto px-4 m-1"
  >
    <div class="flex flex-col items-top gap-12">

      <div class="flex flex-col md:flex-row min-h-screen justify-center items-start space-y-6">
        <div class="md:w-1/3">
          <h2 class="text-3xl font-bold bg-clip-text">
            2025 网协技术部录取名单
          </h2>
          <small><i>* 按姓名首字母排序</i></small>
          <div class="overflow-x-auto">
            <table class="table table-xs table-pin-columns">
              <thead>
              <tr>
                <th>姓名</th>
                <th>班级</th>
              </tr>
              </thead>
              <tbody>
              <tr v-for="item in dataTech">
                <th>{{ item[0] }}</th>
                <td>{{ item[1] }}</td>
                <td>{{ item[2] }}</td>

              </tr>
              </tbody>
            </table>
          </div>
        </div>
        <!--div class="md:w-1/3">
          <h2 class="text-3xl font-bold bg-clip-text">
            2025 网协技术部录取名单
          </h2>
          <small><i>* 按姓名首字母排序</i></small>
          <div class="overflow-x-auto">
            <table class="table table-xs table-pin-columns">
              <thead>
              <tr>
                <th>姓名</th>
                <th>班级</th>
              </tr>
              </thead>
              <tbody>
              <tr v-for="item in dataTech">
                <th>{{ item[0] }}</th>
                <td>{{ item[1] }}</td>
                <td>{{ item[2] }}</td>

              </tr>
              </tbody>
            </table>
          </div>
        </div-->
      </div>

    </div>
  </section>

</template>

<style scoped>

</style>
