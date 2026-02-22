<template>
  <div class="login-container">
    <div class="login-box text-center shadow-lg">
      <div class="ai-logo-circle bg-success mb-3"><i class="fa fa-key text-white"></i></div>
      <h4 class="fw-bold">votre compte</h4>
      <p class="text-muted small mb-4">Veuillez définir votre mot de passe pour accéder à <strong>EvaluaTech</strong></p>

      <form @submit.prevent="finalize">
        <div class="mb-3 text-start">
          <label class="custom-label">Nouveau mot de passe</label>
          <input v-model="pass" type="password" class="custom-input" placeholder="••••••••" required>
        </div>
        <div class="mb-4 text-start">
          <label class="custom-label">Confirmer</label>
          <input v-model="conf" type="password" class="custom-input" placeholder="••••••••" required>
        </div>
        <button type="submit" class="btn-primary-pro bg-success w-100 border-0">Activer mon espace</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import axios from 'axios';

const pass = ref('');
const conf = ref('');
const token = ref('');
const router = useRouter();
const route = useRoute();
const isLoading = ref(false);
const errorMessage = ref('');

onMounted(() => {
  token.value = route.query.token;
});

const finalize = async () => {
  if (pass.value.length < 6) return alert("Le mot de passe est trop court.");
  if (pass.value !== conf.value) return alert("Les mots de passe ne correspondent pas.");
  
  try {
    isLoading.value = true;
    errorMessage.value = "";

    await axios.post('http://localhost:5172/api/Activation/complete', {
        token: token.value,
        password: pass.value
    });

    alert("Compte activé ! Vous pouvez maintenant vous connecter.");
    router.push('/login');
  } catch (error) {
    console.error("Erreur activation:", error);
    alert("L'activation a échoué. Le lien est peut-être expiré.");
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>

@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
.login-container { font-family: 'Plus Jakarta Sans', sans-serif; height: 100vh; display: flex; justify-content: center; align-items: center; background: #f8fafc; }
.login-box { width: 100%; max-width: 400px; background: white; border-radius: 24px; padding: 48px; border: 1px solid #e2e8f0; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.05); }
.ai-logo-circle { width: 64px; height: 64px; border-radius: 16px; display: flex; align-items: center; justify-content: center; margin: 0 auto; font-size: 32px; }
.brand-title { font-weight: 800; color: #1e293b; letter-spacing: -1px; }
.brand-subtitle { color: #64748b; font-size: 14px; }
.custom-label { display: block; font-weight: 600; color: #475569; font-size: 13px; margin-bottom: 6px; }
.custom-input { width: 100%; padding: 12px 16px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; color: #1e293b; font-size: 15px; }
.custom-input:focus { outline: none; border-color: #171b87; box-shadow: 0 0 0 4px rgba(22, 163, 74, 0.1); }
.btn-primary-pro { color: white; border: none; padding: 14px; border-radius: 12px; font-weight: 700; transition: 0.3s; margin-top: 10px; }
.btn-primary-pro:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(40, 71, 152, 0.2); }
</style>