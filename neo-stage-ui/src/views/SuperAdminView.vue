<template>
  <div class="d-flex admin-body">
    <AppSidebar />
    <div class="content flex-grow-1">
      <AppNavbar />
      <div class="p-4 pt-0">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="page-title text-slate-800">Master Control Panel</h2>
          <span class="badge bg-danger-soft text-danger border border-danger px-3">Serveurs IA : Opérationnels</span>
        </div>


        <div class="row g-4 mb-4">
          <div class="col-md-3" v-for="s in masterStats" :key="s.label">
            <div class="glass-card p-3 rounded-4 shadow-sm border-0 text-center">
              <small class="text-muted fw-bold tiny uppercase">{{ s.label }}</small>
              <h3 class="fw-bold text-indigo m-0">{{ s.val }}</h3>
            </div>
          </div>
        </div>

        <div class="row g-4">
          
          <div class="col-lg-7">
            <div class="glass-card p-4 rounded-4 shadow-sm border-0 h-100">
              <h6 class="fw-bold text-slate-800 mb-4"><i class="fa fa-user-plus text-indigo me-2"></i>Demandes d'accès récentes</h6>
              <div class="table-responsive">
                <table class="table align-middle">
                  <thead>
                    <tr class="tiny text-muted uppercase">
                      <th>Entreprise</th>
                      <th>Email</th>
                      <th class="text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="req in pendingRequests" :key="req.id">
                      <td><div class="fw-bold">{{ req.nomEntreprise }}</div><small class="text-muted">{{ req.nomResponsable }}</small></td>
                      <td class="small">{{ req.emailResponsable }}</td>
                      <td class="text-end">
                        <button @click="handleApprove(req.id)" :disabled="isLoading" class="btn btn-success btn-sm rounded-pill px-3 me-1">
                           <i v-if="isLoading" class="fa fa-spinner fa-spin"></i> Accepter
                        </button>
                        <button @click="handleReject(req.id)" :disabled="isLoading" class="btn btn-outline-danger btn-sm rounded-pill px-3">
                           Refuser
                        </button>
                      </td>
                    </tr>
                    <tr v-if="pendingRequests.length === 0">
                      <td colspan="3" class="text-center py-4 text-muted small">Aucune demande en attente.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="col-lg-5">
            <div class="glass-card p-4 rounded-4 shadow-sm border-0 h-100">
              <h6 class="fw-bold text-slate-800 mb-4"><i class="fa fa-chart-pie text-indigo me-2"></i>Utilisation des Ressources IA</h6>
              <canvas id="masterChart" style="max-height: 200px;"></canvas>
              <div class="mt-3">
                <div class="d-flex justify-content-between small mb-1">
                  <span>Tokens IA consommés</span>
                  <span class="fw-bold">82%</span>
                </div>
                <div class="progress" style="height: 6px;">
                  <div class="progress-bar bg-warning" style="width: 82%"></div>
                </div>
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
import axios from 'axios';
import { useToast } from 'vue-toastification';

const toast = useToast();
const API_URL = 'http://localhost:5172/api/Admin';

const masterStats = ref([
  { label: 'Total Entreprises', val: '0' },
  { label: 'Utilisateurs Actifs', val: '0' },
  { label: 'Tests Générés IA', val: '0' },
  { label: 'Alertes Triche', val: '0' }
]);

const pendingRequests = ref([]);
const isLoading = ref(false);

const fetchRequests = async () => {
  try {
    const res = await axios.get(`${API_URL}/pending`);
    pendingRequests.value = res.data;
  } catch (error) {
    console.error("Erreur chargement demandes:", error);
    toast.error("Impossible de charger les demandes.");
  }
};

const handleApprove = async (requestId) => {
  try {
    isLoading.value = true;
    const res = await axios.post(`${API_URL}/approve/${requestId}`);
    toast.success(res.data.message);
    await fetchRequests();
  } catch (error) {
    console.error("Erreur approbation:", error);
    toast.error("Erreur lors de l'approbation.");
  } finally {
    isLoading.value = false;
  }
};

const handleReject = async (requestId) => {
  try {
    isLoading.value = true;
    const res = await axios.post(`${API_URL}/reject/${requestId}`, {
      reason: "Votre demande n'a pas été retenue."
    });
    toast.success(res.data.message);
    await fetchRequests();
  } catch (error) {
    console.error("Erreur refus:", error);
    toast.error("Erreur lors du refus.");
  } finally {
    isLoading.value = false;
  }
};

onMounted(async () => {
  await fetchRequests();
  
  const ctx = document.getElementById('masterChart');
  if (ctx) {
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Tests Techniques', 'Soft Skills', 'Génération IA'],
        datasets: [{
          data: [45, 25, 30],
          backgroundColor: ['#4f46e5', '#06b6d4', '#e2e8f0'],
          borderWidth: 0
        }]
      },
      options: { plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } } } }
    });
  }
});
</script>

<style scoped>
.admin-body { background: #f8fafc; min-height: 100vh; }
.glass-card { background: white; border: 1px solid #e2e8f0; }
.bg-danger-soft { background: #fef2f2; }
.text-indigo { color: #4f46e5 !important; }
.btn-indigo { background: #4f46e5; color: white; border: none; font-weight: 700; transition: 0.3s; }
.btn-indigo:hover { background: #3730a3; transform: scale(1.05); }
.tiny { font-size: 10px; letter-spacing: 0.5px; }
</style>