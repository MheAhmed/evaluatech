<template>
  <div class="d-flex admin-body">
    <AppSidebar />
    <div class="content flex-grow-1">
      <AppNavbar />
      <div class="p-4 pt-0">
        <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <h2 class="page-title text-slate-800 m-0">Suivi des Candidats</h2>
          <div class="d-flex gap-2">
            <button class="btn btn-white-pro shadow-sm"><i class="fa fa-file-excel text-success me-2"></i>Excel</button>
            <button class="btn btn-indigo rounded-3 px-4 fw-bold shadow-sm">Inviter un candidat</button>
          </div>
        </div>

        
        <div class="glass-card p-4 rounded-4 shadow-sm mb-4 border-0 d-flex flex-wrap align-items-center gap-4">
          <div class="flex-grow-1" style="min-width: 250px;">
            <label class="small fw-bold text-slate-600 d-block mb-2">
              Score Minimal requis : <span class="text-indigo">{{ minScore }}%</span>
            </label>
            <input type="range" v-model="minScore" class="form-range custom-slider" min="0" max="100">
          </div>
          
          <div class="search-box">
            <i class="fa fa-search text-muted me-2"></i>
            <input v-model="searchQuery" type="text" placeholder="Rechercher un nom..." class="border-0 bg-transparent outline-none small fw-bold">
          </div>

          <div class="border-start ps-4">
            <h4 class="m-0 fw-bold text-indigo">{{ filteredCandidates.length }}</h4>
            <small class="text-muted tiny uppercase fw-bold">Candidats filtrés</small>
          </div>
        </div>

       
        <div class="glass-card rounded-4 shadow-sm border-0 overflow-hidden">
          <table class="table table-hover align-middle mb-0">
            <thead class="bg-light">
              <tr>
                <th class="ps-4 py-3">Candidat</th>
                <th>Campagne</th>
                <th>Score Technique</th>
                <th>Status IA</th>
                <th class="text-end pe-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in filteredCandidates" :key="c.id" class="animate__animated animate__fadeIn">
                <td class="ps-4">
                  <div class="d-flex align-items-center py-2">
                  
                    <img :src="c.image" class="avatar-circle me-3 shadow-sm" alt="Avatar">
                    <div>
                      <div class="fw-bold text-slate-700">{{ c.name }}</div>
                      <div class="text-muted tiny">{{ c.email }}</div>
                    </div>
                  </div>
                </td>
                <td><span class="campaign-badge">{{ c.campaign }}</span></td>
                <td>
                  <div class="d-flex align-items-center">
                    <div class="progress flex-grow-1 me-3" style="height: 6px; width: 100px;">
                      <div :class="['progress-bar', getScoreColor(c.score)]" :style="{width: c.score + '%'}"></div>
                    </div>
                    <span class="fw-bold small text-slate-700">{{ c.score }}%</span>
                  </div>
                </td>
                <td><span :class="statusClass(c.status)">{{ c.status }}</span></td>
                <td class="text-end pe-4">
                  <router-link to="/candidate-detail" class="btn btn-sm btn-action me-2">Dossier</router-link>
                  <button class="btn btn-sm btn-icon"><i class="fa fa-envelope text-indigo"></i></button>
                </td>
              </tr>
              <tr v-if="filteredCandidates.length === 0">
                <td colspan="5" class="text-center p-5 text-muted">
                   <i class="fa fa-user-slash fa-3x mb-3 opacity-20"></i>
                   <p>Aucun candidat ne correspond à vos critères.</p>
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
const minScore = ref(0);

const candidates = ref([
  { 
    id: 1, 
    name: "Aicha Goubaa", 
    email: "aicha@gmail.com", 
    campaign: "Sénior Vue.js", 
    score: 85, 
    status: "Terminé",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
  },
  { 
    id: 2, 
    name: "Oumayma Matoui", 
    email: "oumayma@pfe.tn", 
    campaign: "Admin .NET", 
    score: 42, 
    status: "En cours",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop"
  },
  { 
    id: 3, 
    name: "Ahmed Mhenni", 
    email: "ahmed@gmail.com", 
    campaign: "Logiciel IA", 
    score: 92, 
    status: "Terminé",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop"
  },
  { 
    id: 4, 
    name: "Fedi Ben Ali", 
    email: "fedi@tech.tn", 
    campaign: "Sénior Vue.js", 
    score: 68, 
    status: "Terminé",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
  }
]);

const filteredCandidates = computed(() => {
  return candidates.value.filter(c => {
    const matchesName = c.name.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesScore = c.score >= minScore.value;
    return matchesName && matchesScore;
  });
});

const getScoreColor = (s) => s >= 80 ? 'bg-success' : s >= 50 ? 'bg-warning' : 'bg-danger';

const statusClass = (s) => {
  if (s === 'Terminé') return 'badge-soft-success';
  if (s === 'En cours') return 'badge-soft-warning';
  return 'badge-soft-secondary';
};
</script>

<style scoped>
.admin-body { background: #f8fafc; min-height: 100vh; font-family: 'Plus Jakarta Sans', sans-serif; }
.glass-card { background: white; border: 1px solid #e2e8f0; }


.avatar-circle { 
  width: 45px; 
  height: 45px; 
  border-radius: 12px; 
  object-fit: cover; 
  border: 2px solid #f1f5f9; 
}

.campaign-badge { background: #f1f5f9; color: #475569; padding: 4px 12px; border-radius: 6px; font-size: 11px; font-weight: 700; }
.badge-soft-success { background: #dcfce7; color: #166534; padding: 5px 12px; border-radius: 50px; font-size: 11px; font-weight: 700; }
.badge-soft-warning { background: #fef9c3; color: #a16207; padding: 5px 12px; border-radius: 50px; font-size: 11px; font-weight: 700; }
.badge-soft-secondary { background: #f1f5f9; color: #64748b; padding: 4px 12px; border-radius: 50px; font-size: 11px; font-weight: 700; }

.search-box { background: #f8fafc; border: 1px solid #e2e8f0; padding: 10px 20px; border-radius: 12px; display: flex; align-items: center; }
.btn-indigo { background: #4f46e5; color: white; border: none; font-weight: 700; }
.btn-indigo:hover { background: #4338ca; }

.btn-white-pro { background: white; border: 1px solid #e2e8f0; color: #475569; font-weight: 600; border-radius: 10px; padding: 8px 16px; }
.btn-action { background: #f5f3ff; color: #4f46e5; border: 1px solid #e0e7ff; font-weight: 700; border-radius: 8px; }
.btn-action:hover { background: #4f46e5; color: white; }

.tiny { font-size: 11px; }
.custom-slider { accent-color: #4f46e5; cursor: pointer; }
.text-indigo { color: #4f46e5 !important; }
</style>