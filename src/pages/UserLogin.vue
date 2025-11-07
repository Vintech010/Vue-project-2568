<template>
  <div
    class="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 via-blue-500 to-blue-700"
  >
    <div
      class="bg-white/90 backdrop-blur-md p-8 sm:p-10 rounded-2xl shadow-2xl w-full max-w-md text-center transform transition-all duration-500 hover:scale-[1.01]"
    >
      <!-- โลโก้ -->
      <div class="flex justify-center mb-5">
        <img src="@/assets/logo.png" alt="logo" class="w-16 h-16 rounded-full shadow-md" />
      </div>

      <!-- หัวเรื่อง -->
      <h2 class="text-2xl font-bold text-gray-800">เข้าสู่ระบบ</h2>
      <p class="text-gray-500 text-sm mb-6">กรุณากรอกข้อมูลเพื่อเข้าสู่ระบบ</p>

      <!-- ฟอร์ม -->
      <form @submit.prevent="login" class="space-y-4 text-left">
        <!-- ชื่อผู้ใช้ -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อผู้ใช้</label>
          <input
            v-model="name"
            type="text"
            placeholder="กรอกชื่อผู้ใช้"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          />
        </div>

        <!-- รหัสผ่าน -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">รหัสผ่าน</label>
          <input
            v-model="password"
            type="password"
            placeholder="กรอกรหัสผ่าน"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          />
        </div>

        <!-- ตำแหน่ง -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">ตำแหน่ง</label>
          <select
            v-model="role"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all text-gray-600"
          >
            <option disabled value="">เลือกตำแหน่ง</option>
            <option value="personnel">บุคลากร</option>
            <option value="evaluator">กรรมการผู้ประเมิน</option>
            <option value="admin">ผู้ดูแลระบบ</option>
          </select>
        </div>

        <!-- ปุ่ม -->
        <button
          type="submit"
          class="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition-colors duration-300"
        >
          เข้าสู่ระบบ
        </button>
      </form>

      <p class="text-sm text-gray-500 mt-6">
        ระบบประเมินผลงานบุคลากร
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import store from '@/router&store/StoreUNIT'

const router = useRouter()
const name = ref('')
const password = ref('')
const role = ref('')

// 🔹 Mock Data
const users = [
  { username: 'admin', password: 'admin1234', role: 'admin' },
  { username: 'admin', password: 'admin1234', role: 'personnel' },
  { username: 'admin', password: 'admin1234', role: 'evaluator' },
]

const login = () => {
  if (!name.value || !password.value || !role.value) {
    alert('กรุณากรอกชื่อ รหัสผ่าน และเลือกตำแหน่ง!')
    return
  }

  const foundUser = users.find(
    (u) =>
      u.username === name.value &&
      u.password === password.value &&
      u.role === role.value
  )

  if (foundUser) {
    store.login(foundUser.username, foundUser.role)
    alert(`เข้าสู่ระบบสำเร็จในบทบาท: ${foundUser.role}`)
    router.push('/dashboard')
  } else {
    alert('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง ❌')
  }
}
</script>
