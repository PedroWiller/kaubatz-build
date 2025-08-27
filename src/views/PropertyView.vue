<template>
  <div class="q-pa-md">
    <h2 class="text-h5 q-mb-md">Lista de Imoveis</h2>
    <property-table :rows="rows" :columns="columns" :action-buttons="buttons" :loading="loading" />
    <div class="q-mt-md flex q-gutter-sm">
      <q-btn color="positive" label="Novo" @click="newProperty" />
    </div>
  </div>
</template>

<script setup>
  import { ref, onMounted } from 'vue'
  import PropertyTable from '../components/Table.vue'
  import router from '../router'
import { getProperties } from '../service/propertyService'

  var rows = ref([])
  const loading = ref(false)

  const columns = [
    { name: 'id', label: 'Id', field: 'id', align: 'left' },
    { name: 'descricao', label: 'Nome', field: 'nome', align: 'left' },
    { name: 'endereco', label: 'Endereço', field: 'endereco', align: 'left' },
     { name: 'acoes', label: 'Ações', field: 'acoes', align: 'center' },
  ]

  const buttons = [
    { label: 'Visualizar', color: 'primary', icon: 'visibility', handler: viewProperty, tooltip: 'Ver detalhes do imóvel' },
    { label: 'Editar', color: 'warning', icon: 'edit', handler: editProperty, tooltip: 'Ver detalhes do imóvel' },
    { label: 'Excluir', color: 'negative', icon: 'delete', handler: deleteProperty, tooltip: 'Ver detalhes do imóvel' },
  ]

  const newProperty = () => router.push('/property-form')

  async function fetchProperties() {
    loading.value = true
    rows.value = await getProperties()
    loading.value = false
  }

  async function editProperty(row) {
    router.push({
      path: '/property-form', query: {
        mode: 'edit',
        id: row.id,
      }
    })
  }

  async function viewProperty(row) {
    router.push({
      path: '/property-form', query: {
        mode: 'view',
        id: row.id,
      }
    })
  }

  async function deleteProperty(row) {
    loading.value = true
    await new Promise(resolve => setTimeout(resolve, 1000))
    rows.value = rows.value.filter(item => item.id !== row.id)
    loading.value = false
  }

  onMounted(() => {
    fetchProperties();
  });

</script>
