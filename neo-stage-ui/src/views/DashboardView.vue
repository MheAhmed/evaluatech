<template>
  <div class="d-flex admin-body">
    <AppSidebar />

    <div class="content flex-grow-1">
      <AppNavbar />

      <div v-if="isLoading" class="p-4 pt-0">
        <div class="row g-4">
          <div class="col-sm-6 col-xl-3" v-for="i in 4" :key="i">
            <div class="bg-white p-4 rounded-4 shadow-sm border border-light">
               <div class="skeleton-icon mb-2"></div>
               <div class="skeleton-text w-75"></div>
            </div>
          </div>
        </div>
      </div>


      <div v-else class="p-4 pt-0 animate__animated animate__fadeIn">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 class="fw-bold text-slate-800 m-0">Tableau de Bord</h2>
            <p class="text-muted small m-0">{{ roleName }}</p>
          </div>
          <span class="badge bg-indigo-soft text-indigo p-2 px-3 rounded-pill border border-indigo">
            <i class="fa fa-user-shield me-2"></i>{{ role }}
          </span>
        </div>

      
        <div class="row g-4">
          <div class="col-sm-6 col-xl-3" v-for="stat in currentStats" :key="stat.label">
            <div class="bg-white rounded-4 d-flex align-items-center justify-content-between p-4 shadow-sm stat-card border border-light">
              <div class="stat-icon-box">
                <i :class="stat.icon + ' text-indigo'"></i>
              </div>
              <div class="ms-3 text-end">
                <p class="mb-1 text-muted small fw-bold">{{ stat.label }}</p>
                <h4 class="mb-0 fw-bold text-slate-800">{{ stat.value }}</h4>
              </div>
            </div>
          </div>
        </div>

      
        <div class="row mt-4 g-4">
          <div class="col-md-8">
            <div class="bg-white p-4 rounded-4 shadow-sm border border-light h-100">
              <h6 class="fw-bold mb-4 text-slate-700">Evolution des Évaluations</h6>
              <canvas id="lineChart" style="max-height: 250px;"></canvas>
            </div>
          </div>
          <div class="col-md-4">
            <div class="bg-white p-4 rounded-4 shadow-sm border border-light h-100">
              <h6 class="fw-bold mb-4 text-slate-700">Répartition des Compétences</h6>
              <canvas id="doughnutChart" style="max-height: 250px;"></canvas>
            </div>
          </div>
        </div>

 
        <div class="row mt-4 g-4">
          <div class="col-md-7">
            <div class="bg-white p-4 rounded-4 shadow-sm border border-light h-100">
              <h6 class="fw-bold mb-3 text-slate-700">Activités Récentes</h6>
              <div class="list-group list-group-flush">
                <div class="list-group-item bg-transparent px-0 py-3 d-flex justify-content-between align-items-center">
                  <span class="text-slate-700 fw-medium">Quiz Architecture .NET</span>
                  <span class="badge-soft-success">Réussi</span>
                </div>
                <div class="list-group-item bg-transparent px-0 py-3 d-flex justify-content-between align-items-center border-0">
                  <span class="text-slate-700 fw-medium">Test Logique IA</span>
                  <span class="badge-soft-warning">En attente</span>
                </div>
              </div>
            </div>
          </div>
          
    
          <div class="col-md-5">
            <div class="promo-card p-4 rounded-4 h-100 text-white shadow d-flex flex-column justify-content-center">
              <h4 class="fw-bold mb-2">EvaluaTech IA</h4>
              <p class="opacity-75 small mb-4">L'algorithme a identifié de nouveaux tests correspondant à votre profil.</p>
              <router-link v-if="role === 'Candidat'" to="/exam-lobby" class="btn btn-light text-indigo fw-bold w-50 py-2">Démarrer</router-link>
              <router-link v-else to="/questions" class="btn btn-light text-indigo fw-bold w-50 py-2">Gérer Banque</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import AppSidebar from '../components/AppSidebar.vue';
import AppNavbar from '../components/AppNavbar.vue';
import Chart from 'chart.js/auto';


const isLoading = ref(true);
const role = ref(localStorage.getItem('role') || 'Candidat');

const roleName = computed(() => {
  const titles = {
    'SuperAdmin': 'Master Administration Maître',
    'AdminEntreprise': 'Gestionnaire Organisation',
    'Formateur': 'Espace Pédagogique',
    'Candidat': 'Espace d\'Évaluation Personnel'
  };
  return titles[role.value] || titles['Candidat'];
});


const currentStats = computed(() => {
  if (role.value === 'SuperAdmin') {
    return [
      { label: 'Entreprises', value: '42', icon: 'fa fa-building' },
      { label: 'Utilisateurs', value: '1.2k', icon: 'fa fa-users' },
      { label: 'Licences', value: 'Active', icon: 'fa fa-key' },
      { label: 'Alertes', value: '0', icon: 'fa fa-exclamation-triangle' }
    ];
  }
  if (role.value === 'Formateur' || role.value === 'AdminEntreprise') {
    return [
      { label: 'Questions', value: '450', icon: 'fa fa-database' },
      { label: 'Campagnes', value: '8', icon: 'fa fa-bullhorn' },
      { label: 'Taux Réussite', value: '64%', icon: 'fa fa-chart-line' },
      { label: 'Candidats', value: '156', icon: 'fa fa-user-graduate' }
    ];
  }
  return [
    { label: 'Tests Finis', value: '12', icon: 'fa fa-check-circle' },
    { label: 'Score Moyen', value: '78%', icon: 'fa fa-star' },
    { label: 'Certifications', value: '3', icon: 'fa fa-award' },
    { label: 'Temps Passé', value: '4.5h', icon: 'fa fa-clock' }
  ];
});

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false;
    setTimeout(() => { initCharts(); }, 100);
  }, 1200);
});

const initCharts = () => {
  const primaryColor = '#4f46e5';
  
  // Line Chart
  new Chart(document.getElementById('lineChart'), {
    type: 'line',
    data: {
      labels: ['Jan', 'Fev', 'Mar', 'Avr', 'Mai'],
      datasets: [{
        label: 'Progression',
        data: [65, 59, 80, 81, 78],
        borderColor: primaryColor,
        tension: 0.4,
        fill: true,
        backgroundColor: 'rgba(79, 70, 229, 0.05)'
      }]
    },
    options: { 
      plugins: { legend: { display: false } },
      scales: { 
        y: { grid: { color: '#f1f5f9' }, ticks: { color: '#94a3b8' } },
        x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
      } 
    }
  });

  new Chart(document.getElementById('doughnutChart'), {
    type: 'doughnut',
    data: {
      labels: ['Expert', 'Interm.', 'Junior'],
      datasets: [{
        data: [30, 50, 20],
        backgroundColor: [primaryColor, '#38bdf8', '#e2e8f0'],
        borderWidth: 0
      }]
    },
    options: { 
      plugins: { legend: { position: 'bottom', labels: { padding: 20, usePointStyle: true } } },
      cutout: '75%'
    }
  });
};
</script>

<style scoped>
.admin-body { background: #f8fafc; min-height: 100vh; font-family: 'Plus Jakarta Sans', sans-serif; }
.content { background: #f8fafc; }

.text-slate-800 { color: #1e293b; }
.text-slate-700 { color: #334155; }
.text-indigo { color: #4f46e5 !important; }
.bg-indigo-soft { background: #eef2ff; border-color: #4f46e5 !important; }

.stat-card { transition: transform 0.3s ease; }
.stat-card:hover { transform: translateY(-5px); }

.stat-icon-box {
  width: 48px; height: 48px; background: #f5f3ff;
  border-radius: 12px; display: flex; align-items: center; justify-content: center;
  font-size: 20px;
}

.promo-card {
  background: linear-gradient(135deg, #4f46e5 0%, #3730a3 100%);
  border: none;
}

.badge-soft-success { background: #dcfce7; color: #166534; padding: 4px 12px; border-radius: 50px; font-size: 11px; font-weight: 700; }
.badge-soft-warning { background: #fef9c3; color: #854d0e; padding: 4px 12px; border-radius: 50px; font-size: 11px; font-weight: 700; }


.skeleton-icon { width: 48px; height: 48px; background: #f1f5f9; border-radius: 12px; }
.skeleton-text { height: 18px; background: #f1f5f9; border-radius: 6px; }
.skeleton-icon, .skeleton-text { animation: pulse 1.5s infinite ease-in-out; }
@keyframes pulse { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }
</style>