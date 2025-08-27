<template>
  <div class="relative-position">
    <q-table flat bordered :rows="rows" :columns="columns" row-key="id" hide-pagination :loading="loading" :loading-label="loading ? 'Carregando...' : ''" :no-data-label="!loading && rows.length === 0 ? 'Nenhum dado disponível' : ''">
      <template v-slot:body-cell-acoes="props" v-if="actionButtons.length">
        <q-td :props="props" class="q-gutter-sm">
          <q-btn v-for="(btn, index) in actionButtons" :key="index" dense :color="btn.color" :icon="btn.icon"
            @click="btn.handler(props.row)">
            <q-tooltip v-if="btn.tooltip">
              {{ btn.tooltip }}
            </q-tooltip>
          </q-btn>
        </q-td>
      </template>
    </q-table>
  </div>
</template>

<script setup>
  defineProps({
    rows: {
      type: Array,
      default: () => []
    },
    columns: {
      type: Array,
      default: () => []
    },
    actionButtons: {
      type: Array,
      default: () => []
    },
    loading: {
      type: Boolean,
      default: false
    }
  })
</script>
