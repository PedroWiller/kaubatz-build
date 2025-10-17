<template>
  <q-page class="flex flex-center bg-grey-2">
    <q-card class="q-pa-lg" style="width: 720px; max-width: 95vw;">
      <q-card-section>
        <div class="text-h6 text-center">Cadastro de Documento</div>
      </q-card-section>

      <q-separator />

      <q-card-section>
        <q-form @submit.prevent="onSubmit" class="q-gutter-md">

          <!-- Upload -->
          <div>
            <label class="text-subtitle2">Upload de Arquivo</label>
            <q-file v-model="form.arquivo" label="Escolher arquivo" filled counter use-chips
              :rules="[val => !!val || 'Selecione um arquivo']" />
          </div>

          <!-- Datas -->
          <q-input filled v-model="form.dataEntrega" label="Data de Entrega" mask="##/##/####" hint="dd/mm/aaaa"
            :rules="[val => !!val || 'Informe a data de entrega']">
            <template v-slot:append>
              <q-icon name="event" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-date v-model="form.dataEntrega" mask="DD/MM/YYYY" />
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>

          <q-input filled v-model="form.dataExpiracao" label="Data de Expiração" mask="##/##/####" hint="dd/mm/aaaa"
            :rules="[val => !!val || 'Informe a data de expiração']">
            <template v-slot:append>
              <q-icon name="event" class="cursor-pointer">
                <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                  <q-date v-model="form.dataExpiracao" mask="DD/MM/YYYY" />
                </q-popup-proxy>
              </q-icon>
            </template>
          </q-input>

          <!-- Descrição -->
          <q-input filled v-model="form.descricao" label="Descrição" placeholder="Digite a descrição"
            :rules="[val => !!val || 'Informe a descrição']" />

          <!-- Tipo -->
          <q-select filled v-model="form.tipo" label="Tipo" :options="tipos"
            :rules="[val => !!val || 'Selecione o tipo']" />

          <!-- Tipo de Documento -->
          <q-select filled v-model="form.tipoDocumento" label="Tipo de Documento" :options="tiposDocumento"
            :rules="[val => !!val || 'Selecione o tipo de documento']" />

          <div class="row q-col-gutter-sm">
            <div class="col">
              <q-btn label="Voltar" color="grey" class="full-width q-mt-md" @click="router.push('/document')" flat />
            </div>
            <div class="col">
              <q-btn label="Cadastrar" color="green" type="submit" class="full-width" no-caps />
            </div>
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
  import { ref } from 'vue'

  const form = ref({
    arquivo: null,
    dataEntrega: '',
    dataExpiracao: '',
    descricao: '',
    tipo: '',
    tipoDocumento: ''
  })

  const tipos = [
    { label: 'Empresa', value: 'empresa' },
    { label: 'Imóvel', value: 'imovel' },
    { label: 'Pessoa Física', value: 'pf' },
    { label: 'Pessoa Jurídica', value: 'pj' }
  ]

  const tiposDocumento = [
    { label: 'Alvará', value: 'alvara' },
    { label: 'CND', value: 'cnd' },
    { label: 'ART', value: 'art' },
    { label: 'Escritura', value: 'escritura' }
  ]

  function onSubmit() {
    if (!form.value.arquivo || !form.value.descricao) return
    console.log('Formulário enviado:', form.value)
    // Aqui você pode fazer o POST para sua API
  }
</script>
