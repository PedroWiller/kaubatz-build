<template>
  <q-page class="q-pa-lg bg-grey-2">
    <q-card class="q-pa-md">

      <q-card-section>
        <div class="text-h5">Documentos</div>
      </q-card-section>

      <q-separator />

      <q-card-section>
        <q-table
          flat
          bordered
          :rows="rows"
          :columns="columns"
          row-key="id"
          class="q-mt-md"
        >
          <template v-slot:body-cell-actions="props">
            <q-td align="center">
              <q-btn
                dense
                color="primary"
                label="Visualizar"
                class="q-mr-sm"
                @click="onView(props.row)"
              />
              <q-btn
                dense
                color="warning"
                label="Editar"
                class="q-mr-sm"
                @click="onEdit(props.row)"
              />
              <q-btn
                dense
                color="negative"
                label="Excluir"
                @click="onDelete(props.row)"
              />
            </q-td>
          </template>
        </q-table>

        <div class="q-mt-md">
          <q-btn color="green" label="Novo" icon="add" class="q-mr-sm" @click="onNew" />
          <q-btn color="grey" label="Voltar" icon="arrow_back" @click="onBack" />
        </div>
      </q-card-section>

      <q-separator spaced />

      <q-card-section class="text-caption text-center text-grey">
        © 2024 Nathaly Kaubatz
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import router from '../router'

const columns = [
  { name: 'id', label: '#', field: 'id', align: 'left' },
  { name: 'tipo', label: 'Tipo', field: 'tipo', align: 'left' },
  { name: 'empresa', label: 'Empresa', field: 'empresa', align: 'left' },
  { name: 'dataEntrega', label: 'Data Entrega', field: 'dataEntrega', align: 'left' },
  { name: 'dataAtualizacao', label: 'Data Atualização', field: 'dataAtualizacao', align: 'left' },
  { name: 'actions', label: 'Ações', align: 'center' }
]

const rows = ref([
  { id: 1, tipo: 'Matrícula', empresa: 'Empresa ABC', dataEntrega: '01/12/2023', dataAtualizacao: '01/12/2024' },
  { id: 2, tipo: 'Escritura', empresa: 'Empresa ABC', dataEntrega: '01/12/2023', dataAtualizacao: '01/12/2024' },
  { id: 3, tipo: 'Projeto Arquitetônico', empresa: 'Empresa ABC', dataEntrega: '01/12/2023', dataAtualizacao: '01/12/2024' },
  { id: 4, tipo: 'CND (Certidão Negativa de Débitos)', empresa: 'Empresa ABC', dataEntrega: '01/12/2023', dataAtualizacao: '01/12/2024' }
])

function onView(row) {
  console.log('Visualizar', row)
}

function onEdit(row) {
  console.log('Editar', row)
}

function onDelete(row) {
  console.log('Excluir', row)
}

function onNew() {
  router.push("/document/form")
}

function onBack() {
  console.log('Voltar')
}
</script>

<style scoped>
.q-page {
  min-height: 100vh;
}
</style>
