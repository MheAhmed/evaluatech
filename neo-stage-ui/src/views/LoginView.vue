<template>
  <div class="login-container">
    <div class="mesh-background"></div>

    <div class="login-box shadow-xl animate__animated animate__fadeIn">
    
      <div class="text-center mb-5">
        <div class="ai-logo-circle mb-3">
          <i class="fa fa-robot"></i>
        </div>
        <h3 class="brand-title">Evalua<span>Tech</span></h3>
        <p class="brand-subtitle">Connectez-vous à votre espace</p>
      </div>
  
      <!-- Message de succès après inscription -->
      <div v-if="requestSent" class="text-center animate__animated animate__zoomIn">
        <div class="success-icon mb-4">
          <i class="fa fa-check-circle fa-4x text-success"></i>
        </div>
        <h4 class="fw-bold text-slate-800">Demande envoyée !</h4>
        <p class="text-muted small px-3">
          Votre demande pour <strong>{{ requestForm.company }}</strong> est en cours de validation par le SuperAdmin. 
          Un email vous sera envoyé prochainement.
        </p>
        <button @click="requestSent = false; isLogin = true" class="btn-primary-indigo w-100 mt-3">
          Retour à la connexion
        </button>
      </div>

  
      <div v-else>
    
        <!-- BOUTON GOOGLE -->
        <div class="google-wrapper mb-4">
          <GoogleLogin :callback="handleGoogleLogin" prompt>
            <template #default="{ login }">
              <button @click="login" class="btn-google-login" type="button">
                <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Google">
                <span>Continuer avec Gmail</span>
              </button>
            </template>
          </GoogleLogin>
        </div>

        <div class="divider mb-4">
          <span>Ou avec votre email</span>
        </div>

  
        <!-- FORMULAIRE LOGIN -->
        <form @submit.prevent="handleClassicLogin" class="auth-form">
          <div v-if="errorMessage" class="alert alert-danger py-2 small mb-3 border-0">
            <i class="fa fa-exclamation-circle me-2"></i> {{ errorMessage }}
          </div>

          <div class="form-group mb-3 text-start">
            <label class="custom-label">Email Professionnel</label>
            <input v-model="loginForm.email" type="email" class="custom-input" placeholder="votre@email.com" required>
          </div>
          <div class="form-group mb-4 text-start">
            <label class="custom-label">Mot de passe</label>
            <input v-model="loginForm.password" type="password" class="custom-input" placeholder="••••••••" required>
          </div>
          <button type="submit" class="btn-primary-indigo w-100" :disabled="isLoading">
            <span v-if="isLoading"><i class="fa fa-spinner fa-spin"></i> Connexion...</span>
            <span v-else>Se connecter <i class="fa fa-sign-in-alt ms-2"></i></span>
          </button>
        </form>

        <div class="mt-4 text-center">
          <p class="small text-muted mb-2">Pas encore de compte ?</p>
          <router-link to="/register" class="back-link fw-bold text-indigo">
            Demander l'accès pour votre entreprise
          </router-link>
        </div>
      </div>


      <div class="mt-4 text-center">
        <router-link to="/" class="back-link">
          <i class="fa fa-arrow-left me-1"></i> Retour au site
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import axios from 'axios'; 

const authStore = useAuthStore();
const router = useRouter();

const isLogin = ref(true);
const isLoading = ref(false);
const errorMessage = ref('');
// URL DU BACKEND
const API_URL = 'http://localhost:5172/api/Auth';

const loginForm = reactive({ email: '', password: '' });

// --- 1. GOOGLE LOGIN ---
const handleGoogleLogin = async (response) => {
  try {
    if (!response.credential) {
      alert("Erreur Google Account.");
      return;
    }
    isLoading.value = true;
    errorMessage.value = "";

    const res = await axios.post(`${API_URL}/google-login`, {
      idToken: response.credential 
    });
    
    const { token: jwtToken, nom, role } = res.data;
    authStore.setUser({ name: nom, email: loginForm.email }, role, jwtToken);

    if (role === 'SuperAdmin') router.push('/super-admin'); 
    else if (role === 'AdminEntreprise') router.push('/dashboard-admin');
    else router.push('/dashboard');

  } catch (error) {
    console.error(error);
    errorMessage.value = "Échec de connexion Google.";
  } finally {
    isLoading.value = false;
  }
};

// --- 2. LOGIN CLASSIQUE ---
const handleClassicLogin = async () => {
  errorMessage.value = '';
  isLoading.value = true;
  try {
    const response = await axios.post(`${API_URL}/login`, {
      email: loginForm.email,
      password: loginForm.password
    });
    const { token, nom, role } = response.data;
    authStore.setUser({ name: nom, email: loginForm.email }, role, token);
    
    if (role === 'SuperAdmin') router.push('/super-admin'); 
    else if (role === 'AdminEntreprise') router.push('/dashboard-admin');
    else router.push('/dashboard');
  } catch (error) {
    errorMessage.value = error.response?.data || "Identifiants incorrects.";
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

.login-container {
  font-family: 'Plus Jakarta Sans', sans-serif;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f8fafc;
  position: relative;
  overflow: hidden;
}

.mesh-background {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: 
    radial-gradient(at 0% 0%, rgba(79, 70, 229, 0.05) 0px, transparent 50%),
    radial-gradient(at 100% 100%, rgba(6, 182, 212, 0.05) 0px, transparent 50%);
  z-index: 0;
}

.login-box {
  width: 100%;
  max-width: 440px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 28px;
  padding: 48px;
  z-index: 1;
}

.ai-logo-circle {
  width: 60px; height: 60px; background: #4f46e5;
  color: white; border-radius: 18px;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto; font-size: 26px;
  box-shadow: 0 10px 15px -3px rgba(79, 70, 229, 0.3);
}

.brand-title { font-weight: 800; color: #1e293b; letter-spacing: -1.5px; font-size: 30px; margin-top: 10px;}
.brand-title span { color: #4f46e5; }
.brand-subtitle { color: #64748b; font-size: 14px; font-weight: 500; }

.segmented-control {
  background: #f1f5f9; padding: 5px; border-radius: 14px; display: flex;
}
.segmented-control button {
  flex: 1; border: none; padding: 10px; border-radius: 10px;
  font-weight: 600; font-size: 13px; color: #64748b;
  background: transparent; transition: 0.3s;
}
.segmented-control button.active {
  background: white; color: #4f46e5; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.btn-google-login {
  width: 100%; padding: 12px; background: white;
  border: 1px solid #e2e8f0; border-radius: 12px;
  font-weight: 600; color: #1e293b;
  display: flex; align-items: center; justify-content: center;
  gap: 15px; transition: all 0.3s ease;
}
.btn-google-login:hover { background: #f8fafc; transform: translateY(-1px); }
.btn-google-login img { width: 22px; height: 22px; }

.divider {
  text-align: center; border-bottom: 1px solid #e2e8f0;
  line-height: 0.1em; margin: 25px 0;
}
.divider span { background: #fff; padding: 0 15px; color: #94a3b8; font-size: 11px; font-weight: 700; text-transform: uppercase; }

.custom-label { display: block; font-weight: 700; color: #1e293b; font-size: 13px; margin-bottom: 8px; margin-left: 4px; }
.custom-input {
  width: 100%; padding: 12px 16px; background: #ffffff;
  border: 1px solid #e2e8f0; border-radius: 12px;
  color: #1e293b; font-size: 14px; transition: 0.2s;
}
.custom-input:focus { outline: none; border-color: #4f46e5; box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1); }

.btn-primary-indigo {
  background: #4f46e5; color: white; border: none;
  padding: 14px; border-radius: 12px; font-weight: 700; transition: 0.3s;
}
.btn-primary-indigo:hover { transform: translateY(-2px); background: #4338ca; box-shadow: 0 10px 20px rgba(79, 70, 229, 0.2); }
.btn-primary-indigo:disabled { background: #a5a6f6; cursor: not-allowed; }

.bg-light-blue { background-color: #eff6ff !important; color: #1e40af; }
.back-link { color: #94a3b8; text-decoration: none; font-size: 13px; font-weight: 600; transition: 0.2s; }
.back-link:hover { color: #4f46e5; }

.text-slate-800 { color: #1e293b; }
</style>