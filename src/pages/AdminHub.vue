<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-purple-100">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-lg text-center">
      <h1 class="text-2xl font-bold text-purple-600 mb-4">⚙️ หน้าผู้ดูแลระบบ (Admin)</h1>
      <p class="text-gray-700 mb-6">
        หน้านี้สำหรับผู้สร้างหรือผู้ดูแลระบบ
        <br />
        สามารถจัดการข้อมูลผู้ใช้ ปรับแต่งสิทธิ์ และดูประวัติการประเมินทั้งหมด
      </p>
      <div class="space-x-4">
        <button
          class="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded transition"
          @click="manageUsers"
        >
          จัดการผู้ใช้
        </button>
        <button
          class="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition"
          @click="viewReports"
        >
          ดูรายงาน
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const manageUsers = () => {
  alert('🧑‍💻 ฟีเจอร์จัดการผู้ใช้จะมาทีหลังนะครับ!')
}
const viewReports = () => {
  alert('📊 ฟีเจอร์ดูรายงานจะมาทีหลังเช่นกันครับ!')
}
</script>
