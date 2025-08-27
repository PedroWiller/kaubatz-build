<template>
  <q-layout view="hHh lpR fFf">
    <!-- Header -->
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn dense flat round icon="menu" @click="toggleLeftDrawer" />
        <q-toolbar-title>
          [G[Doc] 📚📂
        </q-toolbar-title>
        <q-btn dense flat round icon="logout" @click="logout" />
      </q-toolbar>
    </q-header>

    <!-- Drawer lateral -->
    <q-drawer v-model="leftDrawerOpen" show-if-above side="left" bordered class="bg-dark text-white">
      <q-list padding>
        <!-- Empresa -->
        <q-expansion-item icon="business" label="Empresa" dense-toggle>
          <q-item clickable v-ripple to="/company">
            <q-item-section>Lista</q-item-section>
          </q-item>
        </q-expansion-item>

        <!-- Imóvel -->
        <q-expansion-item icon="home" label="Imóvel" dense-toggle>
          <q-item clickable v-ripple to="/property">
            <q-item-section>Gerenciar</q-item-section>
          </q-item>
        </q-expansion-item>

        <!-- Documento -->
        <q-expansion-item icon="description" label="Documento" dense-toggle>
          <q-item clickable v-ripple to="/document/view">
            <q-item-section>Visualizar</q-item-section>
          </q-item>
          <q-item clickable v-ripple to="/document/types">
            <q-item-section>Tipos de Documento</q-item-section>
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
        <q-toolbar-title class="text-center">
          © 2024 Nathaly Kaubatz
        </q-toolbar-title>
      </q-toolbar>
    </q-footer>
  </q-layout>
</template>

<script setup>
import router from '../router'
import { ref } from 'vue'

const leftDrawerOpen = ref(false)

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

const logout = () => {
  router.push('/login')
}

import { onMounted } from 'vue'

onMounted(() => {
  leftDrawerOpen.value = false
})

</script>
