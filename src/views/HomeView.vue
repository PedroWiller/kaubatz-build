<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">📑 Dashboard - Documentos da Casa</div>

    <div class="row q-col-gutter-md">
      <!-- Gráfico 1: Barras -->
      <div class="col-12 col-md-6">
        <q-card class="q-pa-md shadow-2 rounded-borders">
          <q-card-section><div class="text-subtitle1">Documentos por Tipo</div></q-card-section>
          <q-card-section><canvas ref="chartBar"></canvas></q-card-section>
        </q-card>
      </div>

      <!-- Gráfico 2: Linha -->
      <div class="col-12 col-md-6">
        <q-card class="q-pa-md shadow-2 rounded-borders">
          <q-card-section><div class="text-subtitle1">Evolução Conta de Luz (R$)</div></q-card-section>
          <q-card-section><canvas ref="chartLine"></canvas></q-card-section>
        </q-card>
      </div>

      <!-- Gráfico 3: Pizza -->
      <div class="col-12 col-md-4">
        <q-card class="q-pa-md shadow-2 rounded-borders">
          <q-card-section><div class="text-subtitle1">Status dos Documentos</div></q-card-section>
          <q-card-section><canvas ref="chartPie"></canvas></q-card-section>
        </q-card>
      </div>

      <!-- Gráfico 4: Radar -->
      <div class="col-12 col-md-4">
        <q-card class="q-pa-md shadow-2 rounded-borders">
          <q-card-section><div class="text-subtitle1">Frequência de Pagamento</div></q-card-section>
          <q-card-section><canvas ref="chartRadar"></canvas></q-card-section>
        </q-card>
      </div>

      <!-- Gráfico 5: Doughnut -->
      <div class="col-12 col-md-4">
        <q-card class="q-pa-md shadow-2 rounded-borders">
          <q-card-section><div class="text-subtitle1">Distribuição de Custos (R$)</div></q-card-section>
          <q-card-section><canvas ref="chartDoughnut"></canvas></q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

const chartBar = ref(null);
const chartLine = ref(null);
const chartPie = ref(null);
const chartRadar = ref(null);
const chartDoughnut = ref(null);

let charts = [];

onMounted(() => {
  // Bar
  charts.push(
    new Chart(chartBar.value, {
      type: "bar",
      data: {
        labels: ["Contas de Luz", "Água", "IPTU", "Seguros", "Contratos"],
        datasets: [
          {
            label: "Qtd. Documentos",
            data: [12, 9, 3, 5, 7],
            backgroundColor: "rgba(25, 118, 210, 0.7)",
            borderRadius: 6,
          },
        ],
      },
      options: { responsive: true, maintainAspectRatio: false },
    })
  );

  // Line
  charts.push(
    new Chart(chartLine.value, {
      type: "line",
      data: {
        labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"],
        datasets: [
          {
            label: "Conta de Luz",
            data: [320, 290, 350, 400, 370, 360],
            borderColor: "rgba(255, 99, 132, 1)",
            backgroundColor: "rgba(255, 99, 132, 0.2)",
            fill: true,
            tension: 0.3,
          },
        ],
      },
      options: { responsive: true, maintainAspectRatio: false },
    })
  );

  // Pie
  charts.push(
    new Chart(chartPie.value, {
      type: "pie",
      data: {
        labels: ["Ativos", "Arquivados", "Pendentes"],
        datasets: [
          {
            data: [45, 30, 25],
            backgroundColor: ["#42a5f5", "#9ccc65", "#ffb74d"],
          },
        ],
      },
      options: { responsive: true, maintainAspectRatio: false },
    })
  );

  // Radar
  charts.push(
    new Chart(chartRadar.value, {
      type: "radar",
      data: {
        labels: ["Luz", "Água", "IPTU", "Seguros", "Internet"],
        datasets: [
          {
            label: "Pagamentos realizados",
            data: [12, 11, 1, 4, 6],
            backgroundColor: "rgba(255, 206, 86, 0.3)",
            borderColor: "rgba(255, 206, 86, 1)",
            pointBackgroundColor: "#ffca28",
          },
        ],
      },
      options: { responsive: true, maintainAspectRatio: false },
    })
  );

  // Doughnut
  charts.push(
    new Chart(chartDoughnut.value, {
      type: "doughnut",
      data: {
        labels: ["Luz", "Água", "IPTU", "Internet", "Seguro"],
        datasets: [
          {
            data: [360, 120, 800, 200, 300],
            backgroundColor: ["#42a5f5", "#66bb6a", "#ffca28", "#ef5350", "#ab47bc"],
          },
        ],
      },
      options: { responsive: true, maintainAspectRatio: false },
    })
  );
});

onBeforeUnmount(() => {
  charts.forEach((c) => c.destroy());
});
</script>

<style scoped>
.q-card {
  height: 350px;
}
</style>
