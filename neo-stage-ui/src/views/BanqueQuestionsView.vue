<template>
  <div class="d-flex admin-body">
    <AppSidebar />
    <div class="content flex-grow-1">
      <AppNavbar />
      <div class="p-4 pt-0">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold text-slate-800">Banque de Questions</h2>
          <div class="badge bg-indigo-soft text-indigo px-3 py-2 rounded-pill">
            {{ filteredQuestions.length }} Questions disponibles
          </div>
        </div>
        <div class="glass-card p-3 rounded-4 shadow-sm mb-4 border border-light d-flex gap-3">
          <div class="input-group" style="max-width: 400px;">
            <span class="input-group-text bg-white border-end-0"><i class="fa fa-search text-muted"></i></span>
            <input v-model="searchQuery" type="text" class="form-control border-start-0 shadow-none" placeholder="Rechercher une question...">
          </div>
          <select v-model="filterTheme" class="form-select shadow-none" style="max-width: 200px;">
            <option value="">Tous les thèmes</option>
            <option value="Vue.js">Vue.js</option>
            <option value=".NET Core">.NET Core</option>
          </select>
        </div>

    
        <div class="bg-indigo-pro p-4 rounded-4 shadow-sm mb-4 text-white">
          <div class="row align-items-center">
            <div class="col-md-8">
              <h5 class="fw-bold mb-1"><i class="fa fa-magic me-2"></i>Génération Intelligente</h5>
              <p class="small opacity-75 mb-0">Laissez l'IA EvaluaTech créer des questions complexes basées sur vos prérequis.</p>
            </div>
            <div class="col-md-4 text-end">
              <button @click="generateAI" class="btn btn-light text-indigo fw-bold rounded-3 px-4" :disabled="isGenerating">
                <span v-if="isGenerating" class="spinner-border spinner-border-sm me-2"></span>
                {{ isGenerating ? 'L\'IA réfléchit...' : 'Générer par IA' }}
              </button>
            </div>
          </div>
        </div>
        <div class="glass-card rounded-4 shadow-sm border border-light overflow-hidden">
          <table class="table table-hover mb-0">
            <thead class="bg-light">
              <tr>
                <th class="ps-4">Question</th>
                <th>Thème</th>
                <th>Difficulté</th>
                <th class="text-end pe-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(q, index) in filteredQuestions" :key="index">
                <td class="ps-4 fw-medium text-slate-700">{{ q.text }}</td>
                <td><span class="badge badge-soft-indigo">{{ q.theme }}</span></td>
                <td>
                  <span :class="difficultyClass(q.difficulty)">{{ q.difficulty }}</span>
                </td>
                <td class="text-end pe-4">
                  <button class="btn btn-sm text-primary me-2"><i class="fa fa-edit"></i></button>
                  <button @click="removeQuestion(index)" class="btn btn-sm text-danger"><i class="fa fa-trash"></i></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import AppSidebar from '../components/AppSidebar.vue';
import AppNavbar from '../components/AppNavbar.vue';

const searchQuery = ref('');
const filterTheme = ref('');
const isGenerating = ref(false);

const questions = ref([
  { text: "Expliquez le cycle de vie d'un composant Vue.js 3", theme: "Vue.js", difficulty: "Moyen" },
  { text: "Qu'est-ce que l'injection de dépendances en .NET ?", theme: ".NET Core", difficulty: "Difficile" }
]);

const filteredQuestions = computed(() => {
  return questions.value.filter(q => 
    q.text.toLowerCase().includes(searchQuery.value.toLowerCase()) &&
    (filterTheme.value === '' || q.theme === filterTheme.value)
  );
});

const generateAI = () => {
  isGenerating.value = true;
  setTimeout(() => {
    questions.value.unshift({ text: "Nouvelle question générée par l'IA sur " + (filterTheme.value || 'Général'), theme: filterTheme.value || 'IA', difficulty: 'Moyen' });
    isGenerating.value = false;
  }, 2000);
};

const difficultyClass = (level) => {
  if (level === 'Facile') return 'text-success fw-bold';
  if (level === 'Moyen') return 'text-warning fw-bold';
  return 'text-danger fw-bold';
};
</script>

<style scoped>
.admin-body { background: #f8fafc; min-height: 100vh; font-family: 'Plus Jakarta Sans', sans-serif; }
.glass-card { background: white; border: 1px solid #e2e8f0; }
.bg-indigo-pro { background: linear-gradient(135deg, #4f46e5 0%, #3730a3 100%); }
.badge-soft-indigo { background: #f5f3ff; color: #4f46e5; border: 1px solid #e0e7ff; }
.text-indigo { color: #4f46e5 !important; }
.text-slate-800 { color: #1e293b; }
.text-slate-700 { color: #334155; }
</style>