<template>
  <q-layout view="hHh lpR fFf">
    <!-- Header -->
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn dense flat round icon="menu" @click="toggleLeftDrawer" />
        <q-toolbar-title>
          📚📂
        </q-toolbar-title>
        <q-btn dense flat round icon="logout" @click="logout" />
      </q-toolbar>
    </q-header>

    <!-- Drawer lateral -->
    <q-drawer v-model="leftDrawerOpen" show-if-above side="left" bordered class="bg-dark text-white">
      <q-list padding>
          <!-- Home -->
        <q-item clickable v-ripple to="/">
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section>
            Home
          </q-item-section>
        </q-item>
        <!-- Empresa -->
        <q-item clickable v-ripple to="/company">
          <q-item-section avatar>
            <q-icon name="business" />
          </q-item-section>
          <q-item-section>
            Empresa
          </q-item-section>
        </q-item>

        <!-- Imóvel -->
        <q-item clickable v-ripple to="/property">
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section>
            Imóvel
          </q-item-section>
        </q-item>

        <!-- Documento -->
        <q-expansion-item icon="description" label="Documento" dense-toggle>
          <q-item clickable v-ripple to="/document/type" class="q-ml-lg">
            <q-item-section>Tipos de Documento</q-item-section>
          </q-item>

          <q-item clickable v-ripple to="/document" class="q-ml-lg">
            <q-item-section>Manutenção de Documento</q-item-section>
          </q-item>
        </q-expansion-item>
      </q-list>
    </q-drawer>

    <!-- Container principal -->
    <q-page-container>
      <router-view />
    </q-page-container>

    <!-- Rodapé -->
    <q-footer class="bg-dark text-white">
      <q-toolbar>
        <q-toolbar-title class="text-center" style="font-size: 14px;" @click="redirect">
          ©{{ currentYear }} Kaubatz Figueredo - Todos os direitos reservados.
        </q-toolbar-title>
      </q-toolbar>
    </q-footer>
  </q-layout>
</template>

<script setup>
  import router from '../router'
  import { ref } from 'vue'

  const leftDrawerOpen = ref(false)
  const currentYear = ref(new Date().getFullYear())

  const toggleLeftDrawer = () => {
    leftDrawerOpen.value = !leftDrawerOpen.value
  }

  const logout = () => {
    router.push('/login')
  }

  const redirect = () => {
    window.open('https://www.linkedin.com/in/nathaly-kaubatz/', '_blank')
  }

  import { onMounted } from 'vue'

  onMounted(() => {
    leftDrawerOpen.value = false
  })

</script>
