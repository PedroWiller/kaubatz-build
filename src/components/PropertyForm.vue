<template>
  <q-card class="q-pa-lg" style="max-width: 600px; width: 100%;">
    <q-card-section>
      <div class="text-h6 text-center">
        {{ title }}
      </div>
    </q-card-section>

    <q-form @submit.prevent="handleSubmit" class="q-gutter-md">
      <q-input filled v-model="form.matricula" label="Nº Matrícula" :readonly="props.disable" />
      <q-input filled v-model="form.endereco" label="Endereço" :readonly="props.disable" />
      <q-input filled v-model="form.numero" label="Número" type="number" :readonly="props.disable" />
      <q-input filled v-model="form.bairro" label="Bairro" :readonly="props.disable" />

      <div class="row q-col-gutter-sm">
        <div class="col">
          <q-input filled v-model="form.cidade" label="Cidade" :readonly="props.disable" />
        </div>
        <div class="col">
          <q-select
            filled
            v-model="form.estado"
            label="Estado"
            :options="states"
            :readonly="props.disable"
          />
        </div>
      </div>

      <q-input filled v-model="form.cep" label="CEP" mask="#####-###" :readonly="props.disable" />

      <div class="row q-col-gutter-sm" v-if="!props.disable">
        <q-btn type="submit" :label="submitLabel" color="green" class="full-width q-mt-md" />
      </div>
    </q-form>
  </q-card>
</template>

<script setup>
import { reactive, watch } from "vue";
import { Notify } from "quasar";
import { states } from "../utils/contraints";
const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({}),
  },
  title: {
    type: String,
    default: "Cadastro de Imóvel",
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

// Estado interno
const form = reactive({
  matricula: "",
  endereco: "",
  numero: "",
  bairro: "",
  cidade: "",
  estado: "São Paulo",
  cep: "",
});

// Sincroniza dados recebidos
watch(
  () => props.modelValue,
  (val) => Object.assign(form, val),
  { immediate: true }
);

watch(form, (val) => {
  emit("update:modelValue", { ...val });
});

// Submit
function handleSubmit() {
  emit("submit", { ...form });

  Notify.create({
    type: "positive",
    message: "Imóvel cadastrado com sucesso!",
  });
}
</script>
