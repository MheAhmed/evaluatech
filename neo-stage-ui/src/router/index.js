import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'


// --- Espace Public ---
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import TarificationView from '../views/TarificationView.vue'
import DefinirMotDePasseView from '../views/DefinirMotDePasseView.vue'
import NotFoundView from '../views/NotFoundView.vue'

// --- Espace Commun (Auth requise) ---
import DashboardView from '../views/DashboardView.vue'
import ProfilView from '../views/ProfilView.vue'
import SettingsView from '../views/SettingsView.vue'
import AideSupportView from '../views/AideSupportView.vue'

// --- Espace Candidat ---
import AccueilExamenView from '../views/AccueilExamenView.vue'
import QuizView from '../views/QuizView.vue'
import ResultsView from '../views/ResultsView.vue'

// --- Espace Recruteur / Formateur ---
import BanqueQuestionsView from '../views/BanqueQuestionsView.vue'
import CampagnesView from '../views/CampagnesView.vue'
import ListeCandidatsView from '../views/ListeCandidatsView.vue'
import DetailsCandidatView from '../views/DetailsCandidatView.vue'
import InviteView from '../views/InviteView.vue'
import PlanningView from '../views/PlanningView.vue'
import RapportsView from '../views/RapportsView.vue'
import AIGeneratorView from '../views/AIGeneratorView.vue'
import ComparaisonView from '../views/ComparaisonView.vue'
import ConstructeurTestView from '../views/ConstructeurTestView.vue'
import AnalyseComportementaleView from '../views/AnalyseComportementaleView.vue'

// --- Espace Super Administrateur (Master) ---
import SuperAdminView from '../views/SuperAdminView.vue'
import JournalAuditView from '../views/JournalAuditView.vue'
import GestionAbonnementsView from '../views/GestionAbonnementsView.vue'

/**
 * 2. CONFIGURATION DES ROUTES
 */
const routes = [
  // --- Routes Publiques ---
  { path: '/', name: 'home', component: HomeView },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/register', name: 'register', component: RegisterView },
  { path: '/pricing', name: 'pricing', component: TarificationView },
  { path: '/definir-mot-de-passe', name: 'definir-mot-de-passe', component: DefinirMotDePasseView },

  // --- Routes Communes (Tous les rôles connectés) ---
  { path: '/dashboard', name: 'dashboard', component: DashboardView, meta: { requiresAuth: true } },
  { path: '/profile', name: 'profile', component: ProfilView, meta: { requiresAuth: true } },
  { path: '/settings', name: 'settings', component: SettingsView, meta: { requiresAuth: true } },
  { path: '/aide-support', name: 'aide-support', component: AideSupportView, meta: { requiresAuth: true } },

  // --- Routes Candidat ---
  { path: '/exam-lobby', name: 'exam-lobby', component: AccueilExamenView, meta: { requiresAuth: true, role: 'Candidat' } },
  { path: '/quiz', name: 'quiz', component: QuizView, meta: { requiresAuth: true, role: 'Candidat' } },
  { path: '/results', name: 'results', component: ResultsView, meta: { requiresAuth: true, role: 'Candidat' } },

  // --- Routes Formateur / Admin Entreprise ---
  { path: '/dashboard-admin', name: 'dashboard-admin', component: DashboardView, meta: { requiresAuth: true, role: 'AdminEntreprise' } },
  { path: '/questions', name: 'questions', component: BanqueQuestionsView, meta: { requiresAuth: true, role: ['Formateur', 'AdminEntreprise'] } },
  { path: '/campaigns', name: 'campaigns', component: CampagnesView, meta: { requiresAuth: true, role: ['Formateur', 'AdminEntreprise'] } },
  { path: '/candidates-list', name: 'candidates-list', component: ListeCandidatsView, meta: { requiresAuth: true, role: ['Formateur', 'AdminEntreprise'] } },
  { path: '/candidate-detail', name: 'candidate-detail', component: DetailsCandidatView, meta: { requiresAuth: true, role: ['Formateur', 'AdminEntreprise'] } },
  { path: '/invite', name: 'invite', component: InviteView, meta: { requiresAuth: true, role: ['Formateur', 'AdminEntreprise'] } },
  { path: '/planning', name: 'planning', component: PlanningView, meta: { requiresAuth: true, role: ['Formateur', 'AdminEntreprise'] } },
  { path: '/reporting', name: 'reporting', component: RapportsView, meta: { requiresAuth: true, role: ['Formateur', 'AdminEntreprise'] } },
  { path: '/ai-generator', name: 'ai-generator', component: AIGeneratorView, meta: { requiresAuth: true, role: ['Formateur', 'AdminEntreprise'] } },
  { path: '/compare', name: 'compare', component: ComparaisonView, meta: { requiresAuth: true, role: ['Formateur', 'AdminEntreprise'] } },
  { path: '/test-builder', name: 'test-builder', component: ConstructeurTestView, meta: { requiresAuth: true, role: ['Formateur', 'AdminEntreprise'] } },
  { path: '/analyse-comportementale', name: 'analyse-comportementale', component: AnalyseComportementaleView, meta: { requiresAuth: true, role: ['Formateur', 'AdminEntreprise'] } },

  // --- Routes Super Admin (Master) ---
  { path: '/super-admin', name: 'super-admin', component: SuperAdminView, meta: { requiresAuth: true, role: 'SuperAdmin' } },
  { path: '/audit-log', name: 'audit-log', component: JournalAuditView, meta: { requiresAuth: true, role: 'SuperAdmin' } },
  { path: '/gestion-abonnements', name: 'gestion-abonnements', component: GestionAbonnementsView, meta: { requiresAuth: true, role: 'SuperAdmin' } },

  // --- Gestion Erreur 404 ---
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() { return { top: 0 } }
})

/**
 * 3. VERROU DE SÉCURITÉ (Navigation Guard)
 */
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated
  const userRole = authStore.role

  // A. Vérifier si la page nécessite d'être connecté
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'login' })
  }
  // B. Vérifier si la page est restreinte à un ou plusieurs rôles
  else if (to.meta.role) {
    const rolesAutorises = Array.isArray(to.meta.role) ? to.meta.role : [to.meta.role]

    if (!rolesAutorises.includes(userRole)) {
      alert("Accès refusé : Vous n'avez pas les permissions pour cette section.")
      next({ name: 'dashboard' })
    } else {
      next()
    }
  }
  // C. Autoriser l'accès
  else {
    next()
  }
})

export default router