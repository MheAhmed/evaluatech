<template>
  <div class="examen-container">

    <div v-if="!quizFinished" class="container py-5">
      <div class="exam-header mb-5 d-flex justify-content-between align-items-center flex-wrap gap-3">
        <div>
          <h4 class="fw-bold text-slate-800 m-0">Évaluation Technique : FullStack</h4>
          <span class="badge bg-indigo-soft text-indigo mt-1">Surveillance IA Activée</span>
        </div>
        <div class="timer-box shadow-sm animate__animated animate__pulse animate__infinite">
          <i class="fa fa-clock me-2"></i> {{ timeLeft }}
        </div>
      </div>


      <div class="progress-wrapper mb-4">
        <div class="progress-bar-pro" :style="{width: (currentIndex + 1) * (100 / questions.length) + '%'}"></div>
      </div>

      <div class="question-card shadow-lg p-5 rounded-4 bg-white animate__animated animate__fadeIn">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <span class="small-label">Question {{ currentIndex + 1 }} sur {{ questions.length }}</span>
          <span class="text-muted small">Difficulté : <strong class="text-indigo">Moyenne</strong></span>
        </div>
        
        <h2 class="question-text mb-5">{{ questions[currentIndex].text }}</h2>

        <div class="options-grid">
          <div 
            v-for="(option, idx) in questions[currentIndex].options" 
            :key="idx"
            @click="selectOption(idx)"
            :class="['option-item', selectedOption === idx ? 'active' : '']"
          >
            <div class="check-circle">{{ String.fromCharCode(65 + idx) }}</div>
            <span class="option-label">{{ option }}</span>
          </div>
        </div>

        <div class="d-flex justify-content-between mt-5 pt-4 border-top border-light">
          <div class="text-danger small fw-bold" v-if="warnings > 0">
            <i class="fa fa-triangle-exclamation"></i> Alertes triche : {{ warnings }}/3
          </div>
          <div v-else></div>
          <button @click="nextQuestion" class="btn-next shadow" :disabled="selectedOption === null">
            {{ currentIndex === questions.length - 1 ? 'Soumettre l\'examen' : 'Suivant' }}
            <i class="fa fa-arrow-right ms-2"></i>
          </button>
        </div>
      </div>
    </div>

  
    <div v-else class="container text-center py-5">
      <div class="finish-card p-5 rounded-5 shadow-xl bg-white mx-auto animate__animated animate__zoomIn" style="max-width: 600px;">
        <div class="success-checkmark mb-4">
          <div class="check-icon">
            <span class="icon-line line-tip"></span>
            <span class="icon-line line-long"></span>
            <div class="icon-circle"></div>
            <div class="icon-fix"></div>
          </div>
        </div>

        <h1 class="fw-bold text-slate-800 mb-3">Félicitations !</h1>
        <p class="text-muted mb-5">Votre examen a été soumis avec succès. Notre moteur IA analyse maintenant vos performances pour générer votre rapport.</p>
        
        <div class="d-grid gap-3">
          <router-link to="/results" class="btn-indigo-pro shadow">Consulter mon rapport IA</router-link>
          <router-link to="/dashboard" class="text-muted small text-decoration-none">Retour au tableau de bord</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useNotificationStore } from '@/stores/notification';

const notifStore = useNotificationStore();


const questions = [
  { text: "Quelle directive Vue.js est utilisée pour lier des données de manière bidirectionnelle ?", options: ["v-bind", "v-model", "v-on", "v-if"], correct: 1 },
  { text: "Quel est l'avantage principal d'ASP.NET Core ?", options: ["Uniquement Windows", "Performance & Cross-platform", "Pas de base de données", "Ancien langage"], correct: 1 },
  { text: "L'IA d'EvaluaTech utilise quel type de modèle pour l'analyse ?", options: ["Blockchain", "LLM (Large Language Models)", "Simple SQL", "IoT"], correct: 1 }
];

const currentIndex = ref(0);
const selectedOption = ref(null);
const quizFinished = ref(false);
const timeLeft = ref("14:59");
const warnings = ref(0);

const selectOption = (i) => selectedOption.value = i;

const nextQuestion = () => {
  if (currentIndex.value < questions.length - 1) {
    currentIndex.value++;
    selectedOption.value = null;
  } else {
    quizFinished.value = true;
  }
};

const handleVisibilityChange = () => {
  if (document.hidden && !quizFinished.value) {
    warnings.value++;
    alert(`🚨 ALERTE : Sortie d'écran détectée ! (${warnings.value}/3). Votre test sera invalidé à 3 tentatives.`);
    notifStore.addNotification(`Candidat a quitté l'onglet (${warnings.value}/3)`, 'alert');
    if (warnings.value >= 3) quizFinished.value = true;
  }
};

onMounted(() => {
  document.addEventListener("visibilitychange", handleVisibilityChange);
});

onUnmounted(() => {
  document.removeEventListener("visibilitychange", handleVisibilityChange);
});
</script>

<style scoped>
.examen-container { background: #f8fafc; min-height: 100vh; font-family: 'Plus Jakarta Sans', sans-serif; }
.timer-box { background: #1e293b; color: white; padding: 10px 25px; border-radius: 50px; font-weight: 800; font-family: monospace; font-size: 1.2rem; }
.bg-indigo-soft { background: #eef2ff; color: #4f46e5; }

.progress-wrapper { height: 10px; background: #e2e8f0; border-radius: 50px; overflow: hidden; }
.progress-bar-pro { height: 100%; background: linear-gradient(90deg, #4f46e5, #06b6d4); transition: 0.6s cubic-bezier(0.4, 0, 0.2, 1); }

.question-card { border: 1px solid #e2e8f0; }
.small-label { color: #4f46e5; font-weight: 800; text-transform: uppercase; font-size: 11px; letter-spacing: 1px; }
.question-text { color: #1e293b; font-weight: 700; line-height: 1.3; }

.options-grid { display: grid; gap: 15px; }
.option-item { display: flex; align-items: center; padding: 20px; border: 2px solid #f1f5f9; border-radius: 16px; cursor: pointer; transition: 0.2s; background: #fff; }
.option-item:hover { border-color: #e0e7ff; background: #fcfdff; }
.option-item.active { border-color: #4f46e5; background: #f5f3ff; }

.check-circle { width: 35px; height: 35px; border-radius: 50%; background: #f1f5f9; display: flex; align-items: center; justify-content: center; margin-right: 15px; font-weight: 800; color: #64748b; }
.active .check-circle { background: #4f46e5; color: white; }

.btn-next { background: #4f46e5; color: white; border: none; padding: 14px 40px; border-radius: 12px; font-weight: 700; transition: 0.3s; }
.btn-next:disabled { opacity: 0.5; }
.success-checkmark { width: 80px; height: 80px; margin: 0 auto; position: relative; }
.check-icon { width: 80px; height: 80px; border-radius: 50%; border: 4px solid #4CAF50; position: relative; }
.icon-line { height: 5px; background-color: #4CAF50; display: block; border-radius: 2px; position: absolute; z-index: 10; }
.line-tip { top: 46px; left: 14px; width: 25px; transform: rotate(45deg); }
.line-long { top: 38px; right: 8px; width: 47px; transform: rotate(-45deg); }
.btn-indigo-pro { background: #4f46e5; color: white; padding: 15px; border-radius: 12px; text-decoration: none; font-weight: 700; }
</style>