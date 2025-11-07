<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-green-100">
    <h1 class="text-3xl font-bold mb-4">สวัสดี {{ user?.name }} 👋</h1>
    <p class="text-lg mb-6">บทบาทของคุณคือ: <strong>{{ user?.role }}</strong></p>

    <div v-if="user?.role === 'personnel'" class="bg-white p-4 rounded shadow">
      <p>📄 หน้านี้สำหรับบุคลากร — ดูผลการประเมินของตัวเอง</p>
    </div>

    <div v-if="user?.role === 'evaluator'" class="bg-white p-4 rounded shadow">
      <p>🧾 หน้านี้สำหรับกรรมการ — ประเมินบุคลากรได้</p>
    </div>

    <div v-if="user?.role === 'admin'" class="bg-white p-4 rounded shadow">
      <p>⚙️ หน้านี้สำหรับผู้ดูแลระบบ — ปรับแต่งผู้ใช้ / ข้อมูลได้</p>
    </div>

    <button @click="logout" class="mt-6 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
      ออกจากระบบ
    </button>
  </div>
</template>

<script setup>
import store from '@/router&store/StoreUNIT'
import { useRouter } from 'vue-router'

const router = useRouter()
const user = store.state.user

const logout = () => {
  store.logout()
  router.push('/login')
}
</script>
