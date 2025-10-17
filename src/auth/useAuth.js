// src/auth/useAuth.js
import { ref, computed } from 'vue'
import axios from 'axios'

const tokenKey = 'auth_token'
const userKey = 'auth_user'

const token = ref(localStorage.getItem(tokenKey) || null)
const user = ref(JSON.parse(localStorage.getItem(userKey) || 'null'))

export function useAuth() {
  const isAuthenticated = computed(() => !!token.value)

  function setSession(newToken, newUser = null) {
    token.value = newToken
    localStorage.setItem(tokenKey, newToken)
    if (newUser) {
      user.value = newUser
      localStorage.setItem(userKey, JSON.stringify(newUser))
    }
  }

  function clearSession() {
    token.value = null
    user.value = null
    localStorage.removeItem(tokenKey)
    localStorage.removeItem(userKey)
  }

  async function login(credentials) {
    console.log(credentials);

    // const resp = await axios.post('/api/auth/login', credentials)
    var resp = {}
    if (credentials.username == '123' && credentials.password === 'senha') {
      resp = {
        data: {
          token: 'fake-jwt-token',
          user: "pedro"
        }
      }
    }
    console.log(resp);

    setSession(resp.data.token, resp.data.user)
    return resp
  }
  //
  async function logout() {
    try {
      await axios.post('/api/auth/logout')
    } catch (e) {
      console.log(e);
    }
    clearSession()
  }

  return {
    token,
    user,
    isAuthenticated,
    setSession,
    clearSession,
    login,
    logout,
  }
}
