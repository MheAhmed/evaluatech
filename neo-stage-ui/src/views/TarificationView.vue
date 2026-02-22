<template>
  <div class="pricing-wrapper">
   
    <nav class="pricing-nav p-4 d-flex justify-content-between align-items-center">
      <router-link to="/" class="logo text-decoration-none">
        <h3 class="fw-bold text-slate-800 m-0">Evalua<span class="text-indigo">Tech</span></h3>
      </router-link>
      <router-link to="/connexion" class="btn btn-light-pro shadow-sm">Retour</router-link>
    </nav>

    <div class="container py-5">
      <div class="text-center mb-5 animate__animated animate__fadeInDown">
        <span class="badge bg-indigo-soft text-indigo px-3 py-2 rounded-pill mb-3">Tarification SaaS</span>
        <h1 class="fw-bold text-slate-900">Des plans adaptés à votre <span class="text-indigo">croissance</span></h1>
        <p class="text-muted mx-auto" style="max-width: 600px;">
          Choisissez la puissance de l'IA EvaluaTech pour industrialiser vos recrutements et booster vos performances RH.
        </p>
      </div>

      <div class="row g-4 justify-content-center">
    
        <div class="col-lg-4 col-md-6">
          <div class="pricing-card p-5 rounded-5 bg-white shadow-sm border border-light h-100 transition-all">
            <div class="mb-4">
              <h5 class="fw-bold">Starter</h5>
              <div class="d-flex align-items-baseline">
                <h2 class="fw-extrabold mb-0">0 DT</h2>
                <span class="text-muted ms-2">/mois</span>
              </div>
              <p class="small text-muted mt-2">Idéal pour tester la plateforme</p>
            </div>
            <ul class="list-unstyled mb-5">
              <li class="mb-3 small"><i class="fa fa-check text-success me-2"></i> 10 Candidats / mois</li>
              <li class="mb-3 small"><i class="fa fa-check text-success me-2"></i> Banque de questions standard</li>
              <li class="mb-3 small"><i class="fa fa-check text-success me-2"></i> Rapports de base</li>
              <li class="mb-3 small text-muted opacity-50"><i class="fa fa-times me-2"></i> Assistant IA Pro</li>
              <li class="mb-3 small text-muted opacity-50"><i class="fa fa-times me-2"></i> Export PDF personnalisé</li>
            </ul>
            <router-link to="/connexion" class="btn btn-outline-indigo w-100 rounded-3 py-2 fw-bold">Commencer gratuitement</router-link>
          </div>
        </div>

       
        <div class="col-lg-4 col-md-6">
          <div class="pricing-card p-5 rounded-5 bg-white shadow-lg border-indigo-2 h-100 position-relative transform-scale">
            <div class="popular-badge">Plus populaire</div>
            <div class="mb-4">
              <h5 class="fw-bold text-indigo">Business IA</h5>
              <div class="d-flex align-items-baseline">
                <h2 class="fw-extrabold mb-0 text-indigo">149 DT</h2>
                <span class="text-muted ms-2">/mois</span>
              </div>
              <p class="small text-muted mt-2">La puissance totale de l'IA pour vos RH</p>
            </div>
            <ul class="list-unstyled mb-5">
              <li class="mb-3 small"><i class="fa fa-check text-indigo me-2"></i> <strong>Candidats illimités</strong></li>
              <li class="mb-3 small"><i class="fa fa-check text-indigo me-2"></i> Générateur de tests par IA</li>
              <li class="mb-3 small"><i class="fa fa-check text-indigo me-2"></i> Proctoring (Anti-triche) avancé</li>
              <li class="mb-3 small"><i class="fa fa-check text-indigo me-2"></i> Analyses prédictives IA</li>
              <li class="mb-3 small"><i class="fa fa-check text-indigo me-2"></i> Exports PDF & Excel illimités</li>
            </ul>
            <router-link to="/connexion" class="btn btn-indigo w-100 rounded-3 py-2 fw-bold shadow">Essai gratuit de 14 jours</router-link>
          </div>
        </div>

   
        <div class="col-lg-4 col-md-6">
          <div class="pricing-card p-5 rounded-5 bg-white shadow-sm border border-light h-100 transition-all">
            <div class="mb-4">
              <h5 class="fw-bold">Custom</h5>
              <h2 class="fw-extrabold mb-0">Sur devis</h2>
              <p class="small text-muted mt-2">Pour les grandes organisations</p>
            </div>
            <ul class="list-unstyled mb-5">
              <li class="mb-3 small"><i class="fa fa-check text-primary me-2"></i> Multi-entreprises (Sub-tenants)</li>
              <li class="mb-3 small"><i class="fa fa-check text-primary me-2"></i> API d'intégration personnalisée</li>
              <li class="mb-3 small"><i class="fa fa-check text-primary me-2"></i> Support dédié 24/7</li>
              <li class="mb-3 small"><i class="fa fa-check text-primary me-2"></i> On-premise ou Cloud privé</li>
            </ul>
            <button class="btn btn-dark w-100 rounded-3 py-2 fw-bold">Contacter l'équipe</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';

</script>

<style scoped>
.pricing-wrapper { background: #f8fafc; min-height: 100vh; font-family: 'Plus Jakarta Sans', sans-serif; }
.text-indigo { color: #4f46e5 !important; }
.bg-indigo-soft { background: #eef2ff; }
.text-slate-900 { color: #0f172a; }
.text-slate-800 { color: #1e293b; }

.pricing-card { transition: all 0.3s ease; }
.pricing-card:hover { transform: translateY(-10px); }

.border-indigo-2 { border: 2px solid #4f46e5 !important; }
.transform-scale { transform: scale(1.05); z-index: 10; }
@media (max-width: 991px) { .transform-scale { transform: scale(1); } }

.popular-badge {
  position: absolute; top: 20px; right: -30px;
  background: #4f46e5; color: white;
  padding: 5px 40px; font-size: 10px; font-weight: 800;
  text-transform: uppercase; transform: rotate(45deg);
  box-shadow: 0 4px 10px rgba(79, 70, 229, 0.3);
}

.btn-indigo { background: #4f46e5; color: white; border: none; }
.btn-outline-indigo { border: 1px solid #4f46e5; color: #4f46e5; background: white; }
.btn-outline-indigo:hover { background: #f5f3ff; }
.btn-light-pro { background: white; border: 1px solid #e2e8f0; color: #64748b; font-weight: 700; border-radius: 10px; }

.fw-extrabold { font-weight: 800; font-size: 2.5rem; letter-spacing: -1px; }
</style>