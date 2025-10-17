<template>
  <q-page class="flex flex-center bg-grey-2">
    <q-card class="q-pa-lg" style="width: 600px; max-width: 90vw;">
      <q-card-section>
        <div class="text-h6 text-center">Cadastro de Tipo de Documento</div>
      </q-card-section>

      <q-separator />

      <q-card-section>
        <q-form @submit.prevent="onSubmit" class="q-gutter-md">

          <q-input filled v-model="form.descricao" label="Descrição" :rules="[val => !!val || 'Informe a descrição']" />

          <q-select filled v-model="form.tipo" :options="tipos" label="Tipo"
            :rules="[val => !!val || 'Selecione um tipo']" />


          <div class="row q-col-gutter-sm">
            <div class="col">
              <q-btn label="Voltar" color="grey" class="full-width q-mt-md" @click="router.push('/document')" flat />
            </div>
            <div class="col">
              <q-btn type="submit" :label="submitLabel" color="green" class="full-width q-mt-md" />
            </div>
          </div>

        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'

const $q = useQuasar()
const router = useRouter()

const form = ref({
  descricao: '',
  tipo: ''
})

const tipos = [
  { label: 'Imóvel', value: 'imovel' },
  { label: 'Pessoa Física', value: 'pf' },
  { label: 'Pessoa Jurídica', value: 'pj' },
  { label: 'Obra', value: 'obra' },
]

const submitLabel = 'Salvar'

function onSubmit() {
  if (!form.value.descricao || !form.value.tipo) return
  $q.notify({
    message: 'Documento cadastrado com sucesso!',
    color: 'green',
    icon: 'check',
    position: 'top'
  })
  console.log('Form enviado:', form.value)
  // Aqui você pode fazer o POST para sua API
}
</script>
