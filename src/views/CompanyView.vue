<template>
  <div class="q-pa-md">
    <h2 class="text-h5 q-mb-md">Lista de Empresas</h2>
    <company-table :rows="rows" :columns="columns" :action-buttons="buttons" :loading="loading" />
    <div class="q-mt-md flex q-gutter-sm">
      <q-btn color="positive" label="Novo" @click="newCompany" />
    </div>
  </div>
</template>

<script setup>
  import { ref, onMounted } from 'vue'
  import CompanyTable from '../components/Table.vue'
  import router from '../router'
  import { getCompanies } from '../service/companyService.js'

  var rows = ref([])
  const loading = ref(false)

  const columns = [
    { name: 'id', label: 'Id', field: 'id', align: 'left' },
    { name: 'nome', label: 'Nome', field: 'nome', align: 'left' },
    { name: 'endereco', label: 'Endereço', field: 'endereco', align: 'left' },
    { name: 'acoes', label: 'Ações', field: 'acoes', align: 'center' },
  ]

  const buttons = [
    { label: 'Visualizar', color: 'primary', icon: 'visibility', handler: viewCompany, tooltip: 'Ver detalhes da empresa' },
    { label: 'Editar', color: 'warning', icon: 'edit', handler: editCompany, tooltip: 'Ver detalhes da empresa' },
    { label: 'Excluir', color: 'negative', icon: 'delete', handler: deleteCompany, tooltip: 'Ver detalhes da empresa' },
  ]

  const newCompany = () => router.push('/company-form')

  async function fetchCompanies() {
    loading.value = true
    rows.value = await getCompanies()
    loading.value = false
  }

  async function editCompany(row) {
    router.push({
      path: '/company-form', query: {
        mode: 'edit',
        id: row.id,
      }
    })
  }

  async function viewCompany(row) {
    router.push({
      path: '/company-form', query: {
        mode: 'view',
        id: row.id,
      }
    })
  }

  async function deleteCompany(row) {
    loading.value = true
    await new Promise(resolve => setTimeout(resolve, 1000))
    rows.value = rows.value.filter(item => item.id !== row.id)
    loading.value = false
  }

  onMounted(() => {
    fetchCompanies();
  });

</script>
