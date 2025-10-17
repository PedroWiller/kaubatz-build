<template>
  <div class="q-pa-md">
    <h2 class="text-h5 q-mb-md">Tipos de Documentos</h2>
    <documentTable :rows="rows" :columns="columns" :action-buttons="buttons" :loading="loading" />
    <div class="q-mt-md flex q-gutter-sm">
      <q-btn color="positive" label="Novo" @click="newDocumentType" />
    </div>
  </div>
</template>

<script setup>
  import { ref, onMounted } from 'vue'
  import documentTable from '../components/Table.vue'
  import router from '../router'
  import { getCompanies } from '../service/companyService.js'

  var rows = ref([])
  const loading = ref(false)

  const columns = [
    { name: 'id', label: 'Id', field: 'id', align: 'left' },
    { name: 'descricao', label: 'Descricao', field: 'descricao', align: 'left' },
    { name: 'nome', label: 'Nome', field: 'nome', align: 'left' },
    { name: 'acoes', label: 'Ações', field: 'acoes', align: 'center' },
  ]

  const buttons = [
    { label: 'Editar', color: 'warning', icon: 'edit', handler: editDocumentType, tooltip: 'Ver detalhes do tipo de documento' },
  ]

  const newDocumentType = () => router.push('/document/type/form')

  async function fetchDocumentTypes() {
    loading.value = true
    rows.value = await getCompanies()
    loading.value = false
  }

  async function editDocumentType(params) {

  }

  onMounted(() => {
    fetchDocumentTypes();
  });

</script>
