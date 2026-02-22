<template>
  <div class="d-flex admin-body">
    <AppSidebar />
    <div class="content flex-grow-1">
      <AppNavbar />
      <div class="p-4 pt-0 text-slate-800">
        <h2 class="page-title mb-4">Gestion des Invitations</h2>

        <div class="row g-4">
   
          <div class="col-lg-5">
            <div class="glass-card p-4 rounded-4 shadow-sm border-0">
              <h5 class="fw-bold mb-3"><i class="fa fa-paper-plane text-indigo me-2"></i>Nouvelle Invitation</h5>
              <div class="mb-3">
                <label class="small fw-bold text-muted">Email du candidat</label>
                <input v-model="newInvite.email" type="email" class="form-control-pro" placeholder="candidat@email.tn">
              </div>
              <div class="mb-4">
                <label class="small fw-bold text-muted">Attribuer à une campagne</label>
                <select v-model="newInvite.campaign" class="form-select-pro">
                  <option>Développeur FullStack .NET</option>
                  <option>Stage Data Science</option>
                </select>
              </div>
              <button @click="sendInvite" class="btn btn-indigo w-100 rounded-3 py-2 shadow-sm" :disabled="sending">
                <span v-if="sending" class="spinner-border spinner-border-sm me-2"></span>
                Envoyer le lien d'activation
              </button>
            </div>
          </div>
          <div class="col-lg-7">
            <div class="glass-card p-4 rounded-4 shadow-sm border-0 h-100">
              <h6 class="fw-bold mb-3">Invitations envoyées</h6>
              <div class="table-responsive">
                <table class="table table-hover align-middle">
                  <thead>
                    <tr class="text-muted small">
                      <th>Email</th>
                      <th>Statut</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="invite in invitations" :key="invite.email">
                      <td class="small fw-bold">{{ invite.email }}</td>
                      <td>
                        <span :class="invite.status === 'Activé' ? 'badge-success-soft' : 'badge-warning-soft'">
                          {{ invite.status }}
                        </span>
                      </td>
                      <td>
                        <button v-if="invite.status === 'En attente'" class="btn btn-sm text-indigo p-0">Relancer</button>
                        <i v-else class="fa fa-check-circle text-success"></i>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import AppSidebar from '../components/AppSidebar.vue';
import AppNavbar from '../components/AppNavbar.vue';

const sending = ref(false);
const newInvite = reactive({ email: '', campaign: 'Développeur FullStack .NET' });

const invitations = ref([
  { email: 'ali.salah@gmail.com', status: 'Activé' },
  { email: 'mouna.test@yahoo.fr', status: 'En attente' }
]);

const sendInvite = () => {
  sending.value = true;
  setTimeout(() => {
    alert(`L'invitation a été envoyée à ${newInvite.email}. Le candidat doit maintenant définir son mot de passe.`);
    invitations.value.unshift({ email: newInvite.email, status: 'En attente' });
    newInvite.email = '';
    sending.value = false;
  }, 1500);
};
</script>

<style scoped>
.admin-body { background: #f8fafc; min-height: 100vh; }
.glass-card { background: white; border: 1px solid #e2e8f0; }
.form-control-pro, .form-select-pro { width: 100%; padding: 12px; border: 1px solid #e2e8f0; border-radius: 12px; background: #f8fafc; font-size: 14px; }
.btn-indigo { background: #4f46e5; color: white; border: none; font-weight: 700; }
.badge-success-soft { background: #dcfce7; color: #15803d; padding: 4px 10px; border-radius: 50px; font-size: 11px; font-weight: 700; }
.badge-warning-soft { background: #fef9c3; color: #a16207; padding: 4px 10px; border-radius: 50px; font-size: 11px; font-weight: 700; }
</style>