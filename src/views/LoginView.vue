<template>
  <div class="login-container">
    <div class="login-card">
      <h2>Login</h2>
      <q-form>
        <div>
          <label for="username">Username:</label>
          <input type="text" id="username" v-model="username">
        </div>
        <div>
          <label for="password">Password:</label>
          <input type="password" id="password" v-model="password">
        </div>
        <q-btn no-caps unelevated class="bg-primary text-white" @click="postLogin" label="LOGIN" />
      </q-form>
      <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Notify } from 'quasar'
import { useRouter } from 'vue-router'
import { useAuth } from '../auth/useAuth';

const username = ref('');
const password = ref('');
const errorMessage = ref('');
const router = useRouter()

const postLogin = async () => {
  try {
    if (!username.value || !password.value) {
      throw new Error('Preencha Usuário e Senha!')
    }

   const resp = await useAuth().login({username: username.value, password: password.value})

    if (resp.data.token) {
      errorMessage.value = ''
      router.push('/')
    } else {
      throw new Error('Usuário ou Senha incorretos')
    }
  } catch (err) {
    errorMessage.value = err.message
    Notify.create({
      message: err.message,
      color: 'red',
      icon: 'error',
      position: 'top',
      timeout: 4000
    })
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.login-card {
  padding: 2rem;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.error-message {
  color: red;
  margin-top: 1rem;
}
</style>


<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f6fa;
}

.login-card {
  background: #fff;
  padding: 2rem 2.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
  min-width: 320px;
}

.login-card h2 {
  margin-bottom: 1.5rem;
  text-align: center;
}

.login-card form>div {
  margin-bottom: 1rem;
}

.login-card label {
  display: block;
  margin-bottom: 0.25rem;
  font-weight: 500;
}

.login-card input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #dcdde1;
  border-radius: 6px;
  font-size: 1rem;
}

.login-card button {
  width: 100%;
  padding: 0.75rem;
  background: #4078c0;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 0.5rem;
  transition: background 0.2s;
}

.login-card button:hover {
  background: #305a8c;
}

.error-message {
  color: red;
  margin-top: 10px;
  text-align: center;
}
</style>
