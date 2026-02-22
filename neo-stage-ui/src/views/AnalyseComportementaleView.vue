<template>
  <div class="d-flex admin-body">
    <AppSidebar />
    <div class="content flex-grow-1">
      <AppNavbar />
      <div class="p-4 pt-0">
        <h2 class="page-title text-slate-800 mb-4">Analyse Comportementale IA</h2>

        <div class="row g-4">
          <div class="col-lg-4">
            <div class="glass-card p-4 rounded-5 shadow-sm border-0 text-center bg-white">
              <div class="ai-gauge mx-auto mb-3">
                <div class="gauge-value">88</div>
                <div class="gauge-label">Soft Skills</div>
              </div>
              <h5 class="fw-bold text-slate-700">Profil : Innovateur</h5>
              <p class="small text-muted">L'IA a détecté une forte capacité d'adaptation et une gestion du stress optimale.</p>
            </div>
          </div>
          <div class="col-lg-8">
            <div class="glass-card p-4 rounded-5 shadow-sm border-0 bg-white">
              <h6 class="fw-bold text-slate-800 mb-4">Traits de personnalité détectés</h6>
              <div class="row g-3">
                <div v-for="trait in traits" :key="trait.name" class="col-md-6">
                  <div class="trait-card p-3 rounded-4 border border-light">
                    <div class="d-flex justify-content-between mb-2">
                      <span class="small fw-bold">{{ trait.name }}</span>
                      <span class="text-indigo small fw-bold">{{ trait.val }}%</span>
                    </div>
                    <div class="progress" style="height: 6px;">
                      <div class="progress-bar bg-indigo" :style="{width: trait.val + '%'}"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-12">
            <div class="glass-card p-4 rounded-5 shadow-sm border-0 bg-indigo-dark text-white">
              <h5><i class="fa fa-brain me-2"></i>Interprétation Cognitive</h5>
              <p class="small opacity-90">
                Le candidat prend des décisions réfléchies (temps de lecture moyen : 12s). 
                Aucune hésitation majeure n'a été détectée sur les questions complexes, ce qui indique une grande confiance technique.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import AppSidebar from '../components/AppSidebar.vue';
import AppNavbar from '../components/AppNavbar.vue';

const traits = [
  { name: 'Rigueur', val: 95 },
  { name: 'Adaptabilité', val: 82 },
  { name: 'Communication', val: 70 },
  { name: 'Esprit Critique', val: 88 }
];
</script>

<style scoped>
.ai-gauge {
  width: 120px; height: 120px; border-radius: 50%;
  border: 8px solid #f1f5f9; border-top-color: #4f46e5;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
}
.gauge-value { font-size: 2rem; font-weight: 800; color: #4f46e5; }
.gauge-label { font-size: 10px; text-transform: uppercase; font-weight: 700; color: #94a3b8; }
.bg-indigo-dark { background: #1e1b4b; }
.trait-card { background: #f8fafc; }
.text-indigo { color: #4f46e5 !important; }
</style>