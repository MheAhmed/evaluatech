<template>
  <div class="d-flex admin-body">
    <AppSidebar />
    <div class="content flex-grow-1">
      <AppNavbar />
      <div class="p-4 pt-0">
        <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div>
            <h2 class="page-title text-slate-800 m-0">Constructeur d'Examen</h2>
            <p class="text-muted small">Créez et configurez la structure de votre évaluation IA</p>
          </div>
          <button class="btn btn-indigo rounded-3 shadow-sm px-4 py-2 fw-bold">
            <i class="fa fa-save me-2"></i>Enregistrer le modèle
          </button>
        </div>

        <div class="row g-4">
          <!-- BIBLIOTHÈQUE DE COMPOSANTS -->
          <div class="col-lg-4">
            <div class="glass-card p-4 rounded-4 shadow-sm h-100 border-0">
              <h6 class="fw-bold mb-3 text-slate-700">Sections disponibles</h6>
              <p class="tiny text-muted uppercase fw-bold mb-3">Glissez pour ajouter</p>
              <div class="d-grid gap-2">
                <div v-for="comp in availableComponents" :key="comp.id" class="component-item p-3 rounded-4 border border-light cursor-move">
                  <div class="d-flex align-items-center">
                    <div class="icon-sm-pro bg-light-indigo me-3"><i :class="comp.icon"></i></div>
                    <div>
                      <div class="fw-bold small text-slate-800">{{ comp.name }}</div>
                      <div class="tiny text-muted">{{ comp.type }}</div>
                    </div>
                    <i class="fa fa-grip-vertical ms-auto text-light-pro"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- STRUCTURE ET PARAMÈTRES -->
          <div class="col-lg-8">
            <!-- STRUCTURE DE L'EXAMEN -->
            <div class="glass-card p-4 rounded-4 shadow-sm border-indigo-dashed mb-4">
              <h6 class="text-indigo fw-bold mb-4"><i class="fa fa-layer-group me-2"></i>Séquence de l'évaluation</h6>
              
              <div class="test-timeline">
                <div class="timeline-step p-3 mb-3 rounded-4 bg-indigo text-white shadow-sm d-flex justify-content-between align-items-center animate__animated animate__fadeIn">
                  <div class="d-flex align-items-center">
                    <span class="step-num me-3">1</span>
                    <span>Instructions & Consentement IA</span>
                  </div>
                  <i class="fa fa-lock small"></i>
                </div>
                
                <div class="timeline-step p-3 mb-3 rounded-4 bg-white border border-indigo text-indigo d-flex justify-content-between align-items-center shadow-sm">
                  <div class="d-flex align-items-center">
                    <span class="step-num-outline me-3">2</span>
                    <span class="fw-bold">QCM Technique (Logic .NET & Vue.js)</span>
                  </div>
                  <div class="d-flex gap-2 align-items-center">
                    <span class="badge bg-indigo-soft text-indigo border border-indigo-light">15 Questions</span>
                    <button class="btn btn-sm text-danger"><i class="fa fa-trash-can"></i></button>
                  </div>
                </div>

                <div class="empty-drop-zone p-4 text-center rounded-4 border-dashed text-muted">
                  <i class="fa fa-plus-circle fa-lg mb-2"></i>
                  <p class="small mb-0 fw-semibold">Déposez un composant ici</p>
                </div>
              </div>
            </div>

         
            <div class="glass-card p-4 rounded-4 shadow-sm border-0 border-top border-indigo border-4">
              <h6 class="fw-bold text-slate-800 mb-4">
                <i class="fa fa-shield-alt text-indigo me-2"></i>Options Anti-Triche & Conformité
              </h6>
              <div class="row g-3">
                <div class="col-md-6">
                  <div class="option-toggle p-3 rounded-4 border border-light">
                    <div class="form-check form-switch">
                      <input class="form-check-input" type="checkbox" id="checkAltTab" checked>
                      <label class="form-check-label fw-bold small text-slate-700" for="checkAltTab">Détection Alt+Tab</label>
                    </div>
                    <p class="tiny text-muted mt-1 mb-0">Alerte automatique si le candidat quitte le navigateur.</p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="option-toggle p-3 rounded-4 border border-light">
                    <div class="form-check form-switch">
                      <input class="form-check-input" type="checkbox" id="checkCam">
                      <label class="form-check-label fw-bold small text-slate-700" for="checkCam">Vérification Webcam</label>
                    </div>
                    <p class="tiny text-muted mt-1 mb-0">Analyse de présence et d'identité durant le test.</p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="option-toggle p-3 rounded-4 border border-light">
                    <div class="form-check form-switch">
                      <input class="form-check-input" type="checkbox" id="checkRandom" checked>
                      <label class="form-check-label fw-bold small text-slate-700" for="checkRandom">Randomisation IA</label>
                    </div>
                    <p class="tiny text-muted mt-1 mb-0">Ordre des questions et options unique par candidat.</p>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="option-toggle p-3 rounded-4 border border-light">
                    <div class="form-check form-switch">
                      <input class="form-check-input" type="checkbox" id="checkCopy">
                      <label class="form-check-label fw-bold small text-slate-700" for="checkCopy">Bloquer Copier/Coller</label>
                    </div>
                    <p class="tiny text-muted mt-1 mb-0">Désactive les raccourcis clavier de copie.</p>
                  </div>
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
import AppSidebar from '../components/AppSidebar.vue';
import AppNavbar from '../components/AppNavbar.vue';

const availableComponents = [
  { id: 1, name: 'Questions QCM', type: 'Technique', icon: 'fa fa-list-check' },
  { id: 2, name: 'Cas Pratique', type: 'Architecture', icon: 'fa fa-code' },
  { id: 3, name: 'Test Psychométrique', type: 'Soft Skills', icon: 'fa fa-brain' },
  { id: 4, name: 'Enregistrement Vidéo', type: 'Interview', icon: 'fa fa-video' }
];
</script>

<style scoped>
.admin-body { background: #f8fafc; min-height: 100vh; font-family: 'Plus Jakarta Sans', sans-serif; }
.glass-card { background: white; border: 1px solid #e2e8f0; transition: 0.3s; }
.border-indigo-dashed { border: 2px dashed #4f46e5 !important; background: #fcfdff; }

.icon-sm-pro { width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center; color: #4f46e5; background: #f5f3ff; }
.step-num { width: 24px; height: 24px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800; }
.step-num-outline { width: 24px; height: 24px; border: 2px solid #4f46e5; color: #4f46e5; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800; }

.btn-indigo { background: #4f46e5; color: white; border: none; }
.btn-indigo:hover { background: #3730a3; }
.bg-indigo-soft { background: #eef2ff; }
.border-indigo-light { border-color: #e0e7ff !important; }
.bg-indigo { background: #4f46e5 !important; }

.option-toggle { background: #ffffff; transition: 0.2s; }
.option-toggle:hover { border-color: #4f46e5 !important; background: #fcfdff; }

.cursor-move { cursor: move; }
.border-dashed { border: 2px dashed #cbd5e1; }
.tiny { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
</style>