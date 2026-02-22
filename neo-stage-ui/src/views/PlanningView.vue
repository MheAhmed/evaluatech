<template>
  <div class="d-flex admin-body">
    <AppSidebar />
    <div class="content flex-grow-1">
      <AppNavbar />
      <div class="p-4 pt-0">
        <h2 class="page-title text-slate-800 mb-4">Planification des Sessions</h2>

        <div class="row g-4">
      
          <div class="col-lg-8">
            <div class="glass-card p-4 rounded-4 shadow-sm h-100">
              <div class="d-flex justify-content-between align-items-center mb-4">
                <h6 class="fw-bold m-0">Février 2026</h6>
                <div class="btn-group shadow-sm">
                  <button class="btn btn-sm btn-white border"><i class="fa fa-chevron-left"></i></button>
                  <button class="btn btn-sm btn-white border"><i class="fa fa-chevron-right"></i></button>
                </div>
              </div>
              <div class="calendar-grid">
                <div v-for="day in days" :key="day" class="calendar-header">{{ day }}</div>
                <div v-for="n in 28" :key="n" class="calendar-day border-light">
                  <span class="day-num">{{ n }}</span>
                  <div v-if="n === 14" class="event-pill bg-indigo">Examen .NET (15)</div>
                  <div v-if="n === 16" class="event-pill bg-success">Entretien Ali</div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-4">
            <div class="glass-card p-4 rounded-4 shadow-sm border-0">
              <h6 class="fw-bold mb-3"><i class="fa fa-clock text-indigo me-2"></i>Fenêtre de passage</h6>
              <div class="mb-3">
                <label class="small fw-bold text-muted">Durée de l'examen (min)</label>
                <input type="number" class="form-control-pro" value="45">
              </div>
              <div class="mb-3">
                <label class="small fw-bold text-muted">Date d'ouverture</label>
                <input type="date" class="form-control-pro">
              </div>
              <div class="mb-4">
                <label class="small fw-bold text-muted">Mode de notation</label>
                <select class="form-select-pro text-indigo fw-bold">
                  <option>IA Scoring (Automatique)</option>
                  <option>Manuel (Manager)</option>
                  <option>Mixte</option>
                </select>
              </div>
              <button class="btn btn-indigo w-100 rounded-3 py-2">Appliquer les horaires</button>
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
const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
</script>

<style scoped>
.calendar-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 1px; background: #f1f5f9; border-radius: 12px; overflow: hidden; }
.calendar-header { background: white; padding: 10px; text-align: center; font-weight: 800; font-size: 11px; color: #94a3b8; text-transform: uppercase; }
.calendar-day { background: white; min-height: 90px; padding: 10px; position: relative; }
.day-num { font-size: 12px; font-weight: 700; color: #cbd5e1; }
.event-pill { font-size: 9px; padding: 3px 6px; border-radius: 4px; color: white; margin-top: 5px; font-weight: 700; }
.form-control-pro, .form-select-pro { width: 100%; padding: 10px; border: 1px solid #e2e8f0; border-radius: 10px; background: #f8fafc; font-size: 13px; }
.btn-indigo { background: #4f46e5; color: white; border: none; font-weight: 700; }
</style>