<template>
  <q-page class="q-pa-md flex flex-center">
    <company-form v-model="company" title="Nova Empresa" submit-label="Salvar" @submit="saveCompany"  :disable="disable"/>
  </q-page>
</template>

<script setup>
  import { ref, onMounted } from "vue";
  import CompanyForm from "../components/CompanyForm.vue";
  import { getCompanyById } from "../service/companyService";
  import { useRoute } from 'vue-router'
  const route = useRoute()
  let disable = ref(false)

  const company = ref({
    id: null,
    nome: "",
    cnpj: "",
    endereco: "",
    numero: "",
    bairro: "",
    cidade: "",
    estado: "São Paulo",
    cep: "",
    dataAbertura: "",
    telefone: "",
    email: "",
    responsavel: "",
  });

  function saveCompany(data) {
    console.log("Empresa salva:", data);
    // Aqui você chamaria sua API para persistir
  }

  onMounted(async () => {
    if (route.query.mode === 'edit' && route.query.id) {
      const data = await getCompanyById(route.query.id);

      company.value = data;
      return;
    }

    if (route.query.mode === 'view' && route.query.id) {
      const data = await getCompanyById(route.query.id);

      disable.value = true;
      company.value = data;
    }
  });
</script>
