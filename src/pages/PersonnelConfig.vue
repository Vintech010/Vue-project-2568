<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-blue-100">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center">
      <h1 class="text-2xl font-bold text-blue-600 mb-4">👤 หน้าบุคลากร</h1>
      <p class="text-gray-700 mb-6">
        หน้านี้สำหรับบุคลากรในการดูประวัติการประเมินของตนเอง
        <br />
        และสามารถดาวน์โหลดเป็น PDF ได้ในภายหลัง
      </p>
      <button
        class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition"
        @click="downloadPDF"
      >
        ดาวน์โหลดผลประเมิน (PDF)
      </button>
    </div>
  </div>
</template>

<script setup>
const downloadPDF = () => {
  alert('📄 ระบบดาวน์โหลด PDF จะมาในขั้นต่อไปครับ!')
}
</script>
