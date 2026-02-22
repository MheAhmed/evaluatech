<template>
  <div class="d-flex admin-body">
    <AppSidebar />
    <div class="content flex-grow-1 p-4 text-white">
      <h3 class="mb-4 text-primary"><i class="fa fa-chart-line me-2"></i> Statistiques Décisionnelles</h3>

      <div class="row g-4">
       
        <div class="col-12">
          <div class="bg-secondary p-4 rounded shadow">
            <h5>Moyenne des Scores par Mois (2026)</h5>
            <canvas id="trendChart" style="max-height: 300px;"></canvas>
          </div>
        </div>

  
        <div class="col-md-4">
          <div class="bg-secondary p-4 rounded shadow border-top border-info border-3">
            <h6>Taux de Réussite Global</h6>
            <h2 class="text-info">64.5%</h2>
            <p class="small text-muted">+5% par rapport au mois dernier</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="bg-secondary p-4 rounded shadow border-top border-warning border-3">
            <h6>Thème le plus difficile</h6>
            <h2 class="text-warning">Architecture .NET</h2>
            <p class="small text-muted Moyenne : 42%">Besoin de formation détecté</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="bg-secondary p-4 rounded shadow border-top border-success border-3">
            <h6>Temps moyen de réponse</h6>
            <h2 class="text-success">45s</h2>
            <p class="small text-muted">Vitesse d'exécution optimale</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import AppSidebar from '../components/AppSidebar.vue';
import Chart from 'chart.js/auto';

onMounted(() => {
  const ctx = document.getElementById('trendChart');
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Score Moyen %',
        data: [55, 59, 70, 68, 72, 78],
        borderColor: '#eb1616',
        backgroundColor: 'rgba(235, 22, 22, 0.1)',
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      plugins: { legend: { labels: { color: "#fff" } } },
      scales: {
        y: { ticks: { color: "#fff" }, grid: { color: "#333" } },
        x: { ticks: { color: "#fff" }, grid: { color: "#333" } }
      }
    }
  });
});
</script>