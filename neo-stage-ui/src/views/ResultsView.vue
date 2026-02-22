<template>
  <div class="d-flex admin-body">
    <AppSidebar />

    <div class="content flex-grow-1">
      <AppNavbar />

      <div class="p-4 pt-0">
     
        <div class="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 class="fw-bold text-slate-800 m-0">Analyse de Performance IA</h2>
            <p class="text-muted small">Rapport détaillé de l'examen technique : <span class="text-indigo fw-bold">FullStack .NET & Vue.js</span></p>
          </div>
          <button @click="exportRapport" class="btn btn-indigo-outline rounded-3 px-4 shadow-sm" :disabled="isExporting">
            <span v-if="isExporting" class="spinner-border spinner-border-sm me-2"></span>
            <i v-else class="fa fa-file-pdf me-2"></i>
            {{ isExporting ? 'Génération...' : 'Exporter le rapport PDF' }}
          </button>
        </div>

        <div class="row g-4">
        
          <div class="col-lg-4">
            <div class="glass-card p-4 rounded-4 shadow-sm text-center border-0 h-100 d-flex flex-column justify-content-center">
              <h6 class="text-muted small fw-bold text-uppercase mb-3">Score Global</h6>
              <div class="score-circle mx-auto mb-3">
                <span class="score-value">82</span>
                <span class="score-percent">%</span>
              </div>
              <span class="badge badge-success-soft mx-auto px-3 py-2 rounded-pill">
                <i class="fa fa-medal me-2"></i>Niveau : Avancé
              </span>
              <p class="mt-3 text-muted small">Vous êtes dans le <span class="text-indigo fw-bold">top 15%</span> des candidats de cette campagne.</p>
            </div>
          </div>

        
          <div class="col-lg-8">
            <div class="glass-card p-4 rounded-4 shadow-sm border-0 h-100">
              <h6 class="fw-bold text-slate-800 mb-4"><i class="fa fa-project-diagram text-indigo me-2"></i>Profil de Compétences</h6>
              <div style="max-height: 300px;">
                <canvas id="radarChart"></canvas>
              </div>
            </div>
          </div>

    
          <div class="col-lg-12">
            <div class="ai-insight-card p-4 rounded-4 shadow-sm border-0 text-white">
              <div class="d-flex align-items-center mb-3">
                <div class="ai-icon-pulse me-3">
                  <i class="fa fa-robot"></i>
                </div>
                <h5 class="fw-bold m-0 text-white">Recommandations de l'IA EvaluaTech</h5>
              </div>
              <div class="row">
                <div class="col-md-6 border-end border-white-10">
                  <p class="small opacity-90 mb-2 italic">"Basé sur l'analyse de vos temps de réponse et la précision de vos solutions..."</p>
                  <ul class="list-unstyled small">
                    <li class="mb-2"><i class="fa fa-check-circle text-cyan me-2"></i> <strong>Point Fort :</strong> Excellente gestion de la logique asynchrone et des hooks Vue.js.</li>
                    <li class="mb-2"><i class="fa fa-lightbulb text-warning me-2"></i> <strong>Axe d'amélioration :</strong> Votre architecture .NET pourrait bénéficier d'une meilleure application des Design Patterns (Repository Pattern).</li>
                  </ul>
                </div>
                <div class="col-md-6 ps-md-4">
                  <h6 class="small fw-bold mb-3">Plan d'action suggéré :</h6>
                  <div class="d-flex gap-2">
                    <div class="p-2 bg-white-10 rounded-3 small flex-grow-1 border border-white-10 text-center">
                      Cours conseillé : <br><strong>Entity Framework Pro</strong>
                    </div>
                    <div class="p-2 bg-white-10 rounded-3 small flex-grow-1 border border-white-10 text-center">
                      Prochain objectif : <br><strong>Certification Senior</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

       
          <div class="col-12">
            <div class="glass-card p-4 rounded-4 shadow-sm border-0">
              <h6 class="fw-bold text-slate-800 mb-4">Breakdown par Technologie</h6>
              <div class="table-responsive">
                <table class="table align-middle">
                  <thead>
                    <tr class="text-muted small">
                      <th>Thématique</th>
                      <th style="width: 40%">Score IA</th>
                      <th>Précision</th>
                      <th>Temps Moyen</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="t in themes" :key="t.name">
                      <td class="fw-bold text-slate-700">{{ t.name }}</td>
                      <td>
                        <div class="progress" style="height: 6px; border-radius: 10px;">
                          <div class="progress-bar bg-indigo" :style="{width: t.score + '%'}"></div>
                        </div>
                      </td>
                      <td><span class="fw-bold">{{ t.score }}%</span></td>
                      <td class="text-muted">{{ t.time }}s</td>
                      <td><span :class="t.score >= 70 ? 'badge-success-soft' : 'badge-danger-soft'">{{ t.score >= 70 ? 'Maîtrisé' : 'À renforcer' }}</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import AppSidebar from '../components/AppSidebar.vue';
import AppNavbar from '../components/AppNavbar.vue';
import Chart from 'chart.js/auto';

const isExporting = ref(false);

const themes = [
  { name: 'Architecture Vue.js 3', score: 92, time: 45 },
  { name: 'Logique .NET 10', score: 65, time: 120 },
  { name: 'SQL & Entity Framework', score: 78, time: 85 },
  { name: 'Sécurité SaaS', score: 85, time: 30 }
];

const exportRapport = () => {
  isExporting.value = true;
  setTimeout(() => {
    isExporting.value = false;
    alert("Le rapport PDF professionnel a été généré et téléchargé avec succès !");
  }, 2500);
};

onMounted(() => {
  const ctx = document.getElementById('radarChart');
  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Vue.js', '.NET', 'SQL', 'IA Concepts', 'Logique', 'SaaS'],
      datasets: [{
        label: 'Votre Score',
        data: [92, 65, 78, 85, 90, 85],
        fill: true,
        backgroundColor: 'rgba(79, 70, 229, 0.2)',
        borderColor: '#4f46e5',
        pointBackgroundColor: '#4f46e5',
        pointBorderColor: '#fff',
      }]
    },
    options: {
      maintainAspectRatio: false,
      scales: {
        r: {
          angleLines: { color: '#e2e8f0' },
          grid: { color: '#e2e8f0' },
          pointLabels: { font: { size: 12, weight: '600' }, color: '#64748b' },
          ticks: { display: false }
        }
      },
      plugins: { legend: { display: false } }
    }
  });
});
</script>

<style scoped>
.admin-body { background: #f8fafc; min-height: 100vh; font-family: 'Plus Jakarta Sans', sans-serif; }
.glass-card { background: white; border: 1px solid #e2e8f0; }

.score-circle {
  width: 120px; height: 120px;
  border-radius: 50%;
  border: 10px solid #f5f3ff;
  border-top-color: #4f46e5;
  display: flex; align-items: center; justify-content: center;
}
.score-value { font-size: 3rem; font-weight: 800; color: #1e293b; }
.score-percent { font-size: 1.2rem; font-weight: 700; color: #4f46e5; margin-top: 10px; }


.ai-insight-card {
  background: linear-gradient(135deg, #4f46e5 0%, #312e81 100%);
}
.ai-icon-pulse {
  width: 50px; height: 50px; background: rgba(255,255,255,0.2);
  border-radius: 12px; display: flex; align-items: center; justify-content: center;
  font-size: 24px; animation: pulse-white 2s infinite;
}

@keyframes pulse-white { 0% { box-shadow: 0 0 0 0 rgba(255,255,255,0.4); } 70% { box-shadow: 0 0 0 10px rgba(255,255,255,0); } 100% { box-shadow: 0 0 0 0 rgba(255,255,255,0); } }


.badge-success-soft { background: #dcfce7; color: #166534; }
.badge-danger-soft { background: #fee2e2; color: #991b1b; padding: 4px 12px; border-radius: 50px; font-size: 11px; font-weight: 700; }
.bg-indigo { background-color: #4f46e5 !important; }
.text-indigo { color: #4f46e5 !important; }
.text-cyan { color: #22d3ee !important; }
.bg-white-10 { background: rgba(255,255,255,0.1); }
.border-white-10 { border: 1px solid rgba(255,255,255,0.1) !important; }


.btn-indigo-outline { color: #4f46e5; border: 1px solid #4f46e5; background: white; transition: 0.3s; }
.btn-indigo-outline:hover { background: #f5f3ff; transform: translateY(-2px); }

.italic { font-style: italic; }
.uppercase { text-transform: uppercase; letter-spacing: 1px; }
</style>