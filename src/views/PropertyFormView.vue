<template>
  <q-page class="q-pa-md flex flex-center">
    <property-form v-model="property" title="Novo Imovel" submit-label="Salvar" @submit="saveProperty"
      :disable="disable" />
  </q-page>
</template>

<script setup>
  import { ref } from 'vue';
import PropertyForm from '../components/PropertyForm.vue';

  const property = ref({
    matricula: "",
    endereco: "",
    numero: "",
    bairro: "",
    cidade: "",
    estado: "São Paulo",
    cep: "",
  })

const saveProperty = (data )=> console.log('saved', data);

</script>
