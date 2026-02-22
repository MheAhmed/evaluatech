<template>
  <div>

    <button @click="toggleSidebar" class="mobile-toggle-btn d-lg-none shadow-lg">
      <i :class="isSidebarActive ? 'fa fa-times' : 'fa fa-bars'"></i>
    </button>

  
    <nav :class="['sidebar pe-4 pb-3 shadow-sm', isSidebarActive ? 'active' : '']">
      <div class="navbar bg-white border-bottom border-light mb-4 p-3 d-flex flex-column align-items-start">
        <h3 class="text-indigo fw-extrabold m-0">Evalua<span>Tech</span></h3>
        <span class="badge-role mt-1">{{ roleName }}</span>
      </div>
      
      <div class="navbar-nav w-100 px-3 flex-grow-1">
  
        <router-link to="/dashboard" class="nav-item nav-link" @click="closeOnMobile">
          <i class="fa fa-chart-line me-2"></i>Tableau de bord
        </router-link>

  
        <div v-if="userRole === 'SuperAdmin'" class="menu-section mt-3">
          <p class="menu-label">Administration Master</p>
          <router-link to="/super-admin" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-shield-halved me-2 text-warning"></i>Gestion Entreprises
          </router-link>
          <router-link to="/gestion-abonnements" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-credit-card me-2"></i>Abonnements & CA
          </router-link>
          <router-link to="/audit-log" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-history me-2"></i>Journal d'Audit
          </router-link>
        </div>

  
        <div v-if="userRole === 'AdminEntreprise' || userRole === 'Formateur'" class="menu-section mt-3">
          <p class="menu-label">Gestion Évaluations</p>
          <router-link to="/questions" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-database me-2"></i>Banque Questions
          </router-link>
          <router-link to="/campaigns" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-bullhorn me-2"></i>Campagnes
          </router-link>
          <router-link to="/candidates-list" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-users me-2"></i>Suivi Candidats
          </router-link>
          <router-link to="/analyse-comportementale" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-brain me-2 text-info"></i>Analyse Soft Skills
          </router-link>
          <router-link to="/test-builder" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-tools me-2"></i>Constructeur Test
          </router-link>
          <router-link to="/invite" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-paper-plane me-2 text-primary"></i>Inviter Candidat
          </router-link>
        </div>

       
        <div v-if="userRole === 'Candidat'" class="menu-section mt-3">
          <p class="menu-label">Espace Candidat</p>
          <router-link to="/exam-lobby" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-pen-nib me-2"></i>Passer un examen
          </router-link>
          <router-link to="/results" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-poll me-2"></i>Mes résultats IA
          </router-link>
        </div>

    
        <div class="menu-section mt-3">
          <p class="menu-label">Assistance</p>
          <router-link to="/aide-support" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-question-circle me-2"></i>Aide & Support IA
          </router-link>
        </div>

     
        <div class="mt-auto border-top pt-3 mt-4">
          <router-link to="/profile" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-user-circle me-2"></i>Mon Profil
          </router-link>
          <router-link to="/settings" class="nav-item nav-link" @click="closeOnMobile">
            <i class="fa fa-cog me-2"></i>Paramètres
          </router-link>
          <a @click="logout" href="#" class="nav-item nav-link text-danger">
            <i class="fa fa-power-off me-2"></i>Déconnexion
          </a>
        </div>
      </div>

      <div class="pfe-role-switcher p-3 bg-light m-3 rounded-4 border shadow-sm">
        <label class="tiny fw-bold text-muted d-block mb-2 text-uppercase">Mode Démo PFE :</label>
        <select @change="changeRole($event)" class="form-select form-select-sm border-0 shadow-none">
          <option value="Candidat" :selected="userRole === 'Candidat'">Rôle: Candidat</option>
          <option value="Formateur" :selected="userRole === 'Formateur'">Rôle: Formateur</option>
          <option value="AdminEntreprise" :selected="userRole === 'AdminEntreprise'">Rôle: Admin Entreprise</option>
          <option value="SuperAdmin" :selected="userRole === 'SuperAdmin'">Rôle: Super Admin</option>
        </select>
      </div>
    </nav>
    

    <div v-if="isSidebarActive" class="sidebar-overlay d-lg-none" @click="toggleSidebar"></div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const userRole = computed(() => authStore.role);
const isSidebarActive = ref(false);

const roleName = computed(() => {
  const roles = {
    'SuperAdmin': 'Master SuperAdmin',
    'AdminEntreprise': 'Gestion RH / Entreprise',
    'Formateur': 'Espace Formateur IA',
    'Candidat': 'Session Candidat'
  };
  return roles[userRole.value] || 'Utilisateur';
});

const toggleSidebar = () => {
  isSidebarActive.value = !isSidebarActive.value;
};

const closeOnMobile = () => {
  if (window.innerWidth < 992) isSidebarActive.value = false;
};

const changeRole = (e) => {
  const newRole = e.target.value;
  localStorage.setItem('role', newRole);
  userRole.value = newRole;
  // On force le rechargement pour mettre à jour Pinia et les accès
  window.location.reload();
};

const logout = () => {
  authStore.logout();
  router.push('/login');
};
</script>

<style scoped>
.sidebar {
  min-width: 280px;
  max-width: 280px;
  background: white;
  min-height: 100vh;
  position: sticky;
  top: 0;
  border-right: 1px solid #f1f5f9;
  display: flex;
  flex-direction: column;
  z-index: 1000;
}

.text-indigo { color: #4f46e5; }
.badge-role { 
  font-size: 10px; 
  font-weight: 800; 
  text-transform: uppercase; 
  color: #4f46e5; 
  background: #f5f3ff; 
  padding: 4px 10px; 
  border-radius: 6px; 
  border: 1px solid #e0e7ff; 
}

.menu-label { 
  font-size: 11px; 
  font-weight: 800; 
  color: #94a3b8; 
  text-transform: uppercase; 
  letter-spacing: 1.2px; 
  margin-bottom: 10px; 
  margin-top: 15px;
  padding-left: 10px; 
}

.nav-link {
  color: #64748b;
  font-weight: 600;
  font-size: 14px;
  padding: 12px 15px;
  border-radius: 12px;
  margin-bottom: 4px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
}

.nav-link:hover {
  background: #f8fafc;
  color: #4f46e5;
  transform: translateX(5px);
}

.nav-link.router-link-active {
  background: #4f46e5;
  color: white !important;
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.25);
}

.nav-link.router-link-active i {
  color: white !important;
}

/* RESPONSIVE */
.mobile-toggle-btn {
  position: fixed; top: 15px; left: 15px; z-index: 2500;
  width: 42px; height: 42px; border-radius: 12px;
  background: #4f46e5; color: white; border: none;
}

.sidebar-overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(15, 23, 42, 0.6); z-index: 1500;
  backdrop-filter: blur(4px);
}

@media (max-width: 991px) {
  .sidebar {
    position: fixed; left: -280px; z-index: 2000;
    transition: 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .sidebar.active { left: 0; }
}

.tiny { font-size: 10px; }
.fw-extrabold { font-weight: 800; letter-spacing: -1.5px; }
.brand-text span { color: #4f46e5; }
</style>