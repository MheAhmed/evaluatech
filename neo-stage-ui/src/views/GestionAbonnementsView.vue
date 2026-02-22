<template>
  <div class="d-flex admin-body">
    <AppSidebar />
    <div class="content flex-grow-1">
      <AppNavbar />
      <div class="p-4 pt-0">
        <div class="text-center mb-5">
          <h2 class="fw-bold text-slate-800">Centre d'Assistance EvaluaTech</h2>
          <p class="text-muted">Comment pouvons-nous vous aider aujourd'hui ?</p>
        </div>

        <div class="row g-4">
          <div class="col-md-4" v-for="topic in faq" :key="topic.title">
            <div class="glass-card p-4 rounded-4 shadow-sm border-0 h-100 text-center hover-up">
              <div class="icon-box-large mx-auto mb-3"><i :class="topic.icon"></i></div>
              <h6 class="fw-bold">{{ topic.title }}</h6>
              <p class="tiny text-muted">{{ topic.desc }}</p>
              <button class="btn btn-sm btn-outline-indigo mt-2">Consulter</button>
            </div>
          </div>
        </div>

      
        <div class="mt-5 p-5 bg-white rounded-5 shadow-sm border border-light text-center">
          <h5 class="fw-bold">Besoin d'une réponse immédiate ?</h5>
          <p class="text-muted small">Notre IA de support est disponible 24/7 pour répondre à vos questions techniques.</p>
          <button class="btn btn-indigo px-5 py-2 rounded-pill">Ouvrir le Chat IA</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import AppSidebar from '../components/AppSidebar.vue';
import AppNavbar from '../components/AppNavbar.vue';

const faq = [
  { icon: 'fa fa-user-shield', title: 'Sécurité & Privacy', desc: 'Comment nous protégeons vos données candidat.' },
  { icon: 'fa fa-wand-magic-sparkles', title: 'Utiliser l\'IA', desc: 'Guide pour générer des questions pertinentes.' },
  { icon: 'fa fa-credit-card', title: 'Facturation', desc: 'Gérer vos abonnements et factures.' }
];
</script>

<style scoped>
.icon-box-large { width: 60px; height: 60px; background: #f5f3ff; color: #4f46e5; border-radius: 18px; display: flex; align-items: center; justify-content: center; font-size: 24px; }
.hover-up { transition: 0.3s; cursor: pointer; }
.hover-up:hover { transform: translateY(-5px); border: 1px solid #4f46e5; }
</style>