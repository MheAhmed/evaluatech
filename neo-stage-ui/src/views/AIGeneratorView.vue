<template>
  <div class="d-flex admin-body">
    <AppSidebar />
    <div class="content flex-grow-1">
      <AppNavbar />
      <div class="p-4 pt-0">
        <h2 class="page-title text-slate-800 mb-4">Générateur de Campagne IA</h2>

        <div class="row g-4">
          <div class="col-lg-5">
            <div class="glass-card p-4 rounded-5 shadow-sm border-0">
              <h5 class="fw-bold text-slate-800 mb-3"><i class="fa fa-wand-magic-sparkles text-indigo me-2"></i>Configuration</h5>
              <div class="mb-3">
                <label class="small fw-bold text-muted">Poste ciblé</label>
                <input v-model="job" class="form-control-pro" placeholder="ex: Développeur Backend .NET">
              </div>
              <div class="mb-4">
                <label class="small fw-bold text-muted">Technologies</label>
                <input v-model="tech" class="form-control-pro" placeholder="C#, SQL Server, Docker">
              </div>
              <button @click="generate" class="btn btn-indigo w-100 py-3 rounded-4 shadow" :disabled="loading">
                <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                {{ loading ? 'Analyse IA en cours...' : 'Générer l\'examen complet' }}
              </button>
            </div>
          </div>

          <div class="col-lg-7">
            <div v-if="loading" class="text-center p-5 animate__animated animate__pulse animate__infinite">
              <div class="ai-logo-box mx-auto mb-3"><i class="fa fa-robot"></i></div>
              <p class="text-indigo fw-bold">L'IA compose les questions et les critères...</p>
            </div>

            <div v-if="result && !loading" class="glass-card p-4 rounded-5 shadow-sm border-indigo-pro animate__animated animate__fadeIn">
              <div class="badge-soft-success mb-3">Génération réussie</div>
              <h5 class="fw-bold text-slate-800">{{ result.title }}</h5>
              <hr class="border-light">
              <div v-for="item in result.details" :key="item" class="mb-2 small fw-semibold text-slate-600">
                <i class="fa fa-caret-right text-indigo me-2"></i> {{ item }}
              </div>
              <button class="btn btn-primary w-100 mt-4 rounded-3">Enregistrer ce test</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import AppSidebar from '../components/AppSidebar.vue';
import AppNavbar from '../components/AppNavbar.vue';

const loading = ref(false);
const result = ref(null);
const job = ref('');
const tech = ref('');

const generate = () => {
  loading.value = true;
  setTimeout(() => {
    result.value = {
      title: "Évaluation sur mesure pour : " + job.value,
      details: ["15 Questions QCM Niveau Senior", "1 Étude de cas sur " + tech.value, "Grille de scoring automatique IA"]
    };
    loading.value = false;
  }, 2500);
};
</script>

<style scoped>
.form-control-pro { width: 100%; padding: 12px; border: 1px solid #e2e8f0; border-radius: 12px; background: #f8fafc; }
.border-indigo-pro { border: 2px solid #4f46e5 !important; }
.ai-logo-box { width: 60px; height: 60px; background: #4f46e5; color: white; border-radius: 18px; display: flex; align-items: center; justify-content: center; font-size: 24px; }
.badge-soft-success { background: #dcfce7; color: #166534; display: inline-block; padding: 4px 12px; border-radius: 50px; font-size: 11px; font-weight: 700; }
</style>