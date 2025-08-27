<template>
  <q-card class="q-pa-lg" style="max-width: 600px; width: 100%;">
    <q-card-section>
      <div class="text-h6 text-center">
        {{ title }}
      </div>
    </q-card-section>

    <q-form @submit.prevent="handleSubmit" class="q-gutter-md">
      <q-input filled v-model="form.cnpj" label="CNPJ" mask="##.###.###/####-##"  :readonly="props.disable" />
      <q-input filled v-model="form.endereco" label="Endereço" :readonly="props.disable"/>
      <q-input filled v-model="form.numero" label="Número" type="number" :readonly="props.disable"/>
      <q-input filled v-model="form.bairro" label="Bairro" :readonly="props.disable"/>

      <div class="row q-col-gutter-sm">
        <div class="col">
          <q-input filled v-model="form.cidade" label="Cidade" :readonly="props.disable"/>
        </div>
        <div class="col">
          <q-select filled v-model="form.estado" label="Estado" :options="states" :readonly="props.disable"/>
        </div>
      </div>

      <q-input filled v-model="form.cep" label="CEP" mask="#####-###" :readonly="props.disable"/>
      <q-input filled v-model="form.dataAbertura" label="Data de Abertura" type="date" :readonly="props.disable"/>
      <q-input filled v-model="form.telefone" label="Telefone" mask="(##) ####-####" :readonly="props.disable"/>
      <q-input filled v-model="form.email" label="Email" type="email" :readonly="props.disable"/>
      <q-input filled v-model="form.responsavel" label="Nome do Responsável" :readonly="props.disable" />
      <div class="row q-col-gutter-sm" >
        <div class="col">
          <q-btn label="Voltar" color="grey" class="full-width q-mt-md" @click="router.push('/company')" flat />
        </div>
        <div class="col">
          <q-btn type="submit" :label="submitLabel" color="green" class="full-width q-mt-md"  :disable="props.disable"/>
        </div>
      </div>

    </q-form>
  </q-card>
</template>

<script setup>
  import { reactive, watch } from "vue";
  import { Notify, useQuasar } from "quasar";
import router from "../router";
import { states } from "../utils/contraints";

  // Props
  const props = defineProps({
    modelValue: {
      type: Object,
      default: () => ({}),
    },
    title: {
      type: String,
      default: "Cadastro de Empresa",
    },
    submitLabel: {
      type: String,
      default: "Cadastrar",
    },
    disable: {
      type: Boolean,
      default: false,
    },
  });

  const emit = defineEmits(["update:modelValue", "submit"]);

  // Estado interno (form reativo)
  const form = reactive({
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

  // Sincroniza dados recebidos por props
  watch(
    () => props.modelValue,
    (val) => {
      Object.assign(form, val);
    },
    { immediate: true },

  );

  // Métodos
  function handleSubmit() {
    emit("update:modelValue", { ...form });
    emit("submit", { ...form });

    Notify.create({
      type: "positive",
      message: "Empresa cadastrada com sucesso!",
    });
  }
</script>
