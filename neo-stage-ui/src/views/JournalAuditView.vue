<template>
  <div class="d-flex admin-body">
    <AppSidebar />
    <div class="content flex-grow-1">
      <AppNavbar />
      <div class="p-4 pt-0">
        <h2 class="page-title text-slate-800 mb-4">Journal d'Audit & Sécurité</h2>
        
        <div class="glass-card rounded-4 shadow-sm border-0 p-4">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h6 class="fw-bold m-0 text-slate-700"><i class="fa fa-shield-halved text-danger me-2"></i>Logs Système en temps réel</h6>
            <span class="badge bg-danger rounded-pill">Protection Active</span>
          </div>

          <div class="log-container">
            <div v-for="log in logs" :key="log.id" class="log-item d-flex align-items-start p-3 border-bottom border-light">
              <div :class="log.type === 'alert' ? 'icon-alert' : 'icon-info'">
                <i :class="log.type === 'alert' ? 'fa fa-triangle-exclamation' : 'fa fa-info-circle'"></i>
              </div>
              <div class="ms-3 flex-grow-1">
                <div class="d-flex justify-content-between">
                  <span class="fw-bold text-slate-700 small">{{ log.user }}</span>
                  <span class="text-muted tiny">{{ log.time }}</span>
                </div>
                <p class="mb-0 small text-slate-600">{{ log.action }}</p>
                <div class="mt-1"><span class="badge bg-light text-muted tiny border">IP: {{ log.ip }}</span></div>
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

const logs = [
  { id: 1, user: "SuperAdmin", action: "Compte entreprise 'Orange' activé.", time: "Aujourd'hui, 10:45", ip: "192.168.1.1", type: "info" },
  { id: 2, user: "Candidat #oumayma", action: "Sortie d'écran détectée pendant le Quiz Vue.js", time: "Hier, 16:30", ip: "105.235.12.4", type: "alert" },
  { id: 3, user: "Formateur_ahmed", action: "Suppression de 5 questions en banque.", time: "14/02/2026, 09:20", ip: "41.226.11.0", type: "info" }
];
</script>

<style scoped>
.admin-body { background: #f8fafc; min-height: 100vh; }
.glass-card { background: white; border: 1px solid #e2e8f0; }
.log-item:hover { background: #f9faff; }
.icon-info { color: #4f46e5; font-size: 18px; }
.icon-alert { color: #dc3545; font-size: 18px; }
.tiny { font-size: 10px; font-weight: 700; color: #94a3b8; }
</style>