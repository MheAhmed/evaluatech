<template>
  <div class="d-flex admin-body">
    <AppSidebar />
    <div class="content flex-grow-1">
      <AppNavbar />
      <div class="p-4 pt-0">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="fw-bold text-slate-800">Mes Campagnes</h2>
          <button class="btn btn-primary rounded-3 px-4 shadow-sm">+ Nouvelle Campagne</button>
        </div>

        <div class="row g-4">
          <div v-for="c in campaigns" :key="c.id" class="col-md-6">
            <div class="glass-card p-4 rounded-4 shadow-sm border-0 position-relative overflow-hidden">
              <div class="d-flex justify-content-between">
                <div>
                  <h5 class="fw-bold text-slate-800 mb-1">{{ c.title }}</h5>
                  <p class="text-muted small mb-3">Poste : <span class="text-indigo fw-semibold">{{ c.position }}</span></p>
                </div>
                <span :class="c.status === 'Active' ? 'badge-success-soft' : 'badge-secondary-soft'">{{ c.status }}</span>
              </div>

              <div class="d-flex gap-4 mb-4 mt-2">
                <div class="text-center">
                  <h4 class="mb-0 fw-bold">{{ c.candidates }}</h4>
                  <small class="text-muted tiny uppercase fw-bold">Candidats</small>
                </div>
                <div class="text-center border-start ps-4">
                  <h4 class="mb-0 fw-bold text-success">{{ c.avgScore }}%</h4>
                  <small class="text-muted tiny uppercase fw-bold">Moyenne</small>
                </div>
              </div>

              <div class="d-grid gap-2">
                <router-link to="/invitation" class="btn btn-outline-indigo btn-sm fw-bold py-2">
                  <i class="fa fa-user-plus me-2"></i>Inviter des candidats
                </router-link>
              </div>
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

const campaigns = [
  { id: 1, title: "Recrutement Été 2026", position: "Développeur Fullstack", candidates: 15, avgScore: 74, status: "Active" },
  { id: 2, title: "Stage PFE - IA Team", position: "Data Scientist Junior", candidates: 8, avgScore: 62, status: "Active" }
];
</script>

<style scoped>
.admin-body { background: #f8fafc; min-height: 100vh; }
.glass-card { background: white; border: 1px solid #e2e8f0; transition: transform 0.3s ease; }
.glass-card:hover { transform: translateY(-5px); border-color: #4f46e5; }
.btn-outline-indigo { color: #4f46e5; border: 1px solid #e0e7ff; background: #f5f3ff; }
.btn-outline-indigo:hover { background: #4f46e5; color: white; }
.badge-success-soft { background: #dcfce7; color: #15803d; padding: 4px 12px; border-radius: 50px; font-size: 11px; font-weight: 700; }
.text-indigo { color: #4f46e5; }
.tiny { font-size: 10px; letter-spacing: 1px; }
</style>