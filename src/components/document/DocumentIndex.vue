<script setup>
const document_list = [
  {
    year: 2023,
    department: "技术部",
    url: new URL('../../assets/documents/2023网协技术部试题.docx', import.meta.url).href
  },
  {
    year: 2024,
    department: "技术部",
    url: new URL('../../assets/documents/24网协技术部笔试.docx', import.meta.url).href
  }
]
</script>

<template>
  <section
      class="py-20 md:py-32 container mx-auto px-4"
  >
    <div class="flex flex-col md:flex-row items-center gap-12">
      <div class="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-4 p-4">
        <div class="card bg-base-100 card-md shadow-sm" v-for="document in document_list">
          <div class="card-body">
            <h2 class="card-title">{{ document.year }}年网协{{ document.department }}面试题</h2>
            <!--p>{{ document.url }}</p-->
            <div class="justify-end card-actions">
              <a :href="document.url">
                <button class="btn btn-primary">下载</button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

</template>