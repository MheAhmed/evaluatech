<template>
  <nav class="navbar navbar-expand bg-white sticky-top px-4 py-0 mb-4 shadow-sm border-bottom border-light" style="height: 70px;">
    <div class="ms-auto d-flex align-items-center">
      
   
      <div class="nav-item dropdown me-3">
        <a href="#" class="nav-link dropdown-toggle position-relative" data-bs-toggle="dropdown" @click="notifStore.markAllAsRead()">
          <i class="fa fa-bell text-slate-500 fs-5"></i>
          <span v-if="notifStore.unreadCount > 0" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style="font-size: 0.6rem; margin-top: 8px;">
            {{ notifStore.unreadCount }}
          </span>
        </a>
        <div class="dropdown-menu dropdown-menu-end bg-white border-0 rounded-4 shadow-lg m-0 p-0 overflow-hidden" style="width: 320px;">
          <div class="p-3 border-bottom bg-light-indigo d-flex justify-content-between">
            <h6 class="m-0 fw-bold text-indigo">Notifications</h6>
            <span class="tiny text-indigo fw-bold">{{ notifStore.unreadCount }} Nouvelles</span>
          </div>
          <div class="notif-list" style="max-height: 350px; overflow-y: auto;">
            <a v-for="n in notifStore.notifications" :key="n.id" href="#" class="dropdown-item p-3 border-bottom border-light">
              <div class="d-flex align-items-start">
                <div :class="['notif-icon me-3', n.type]">
                  <i :class="n.type === 'alert' ? 'fa fa-triangle-exclamation' : 'fa fa-info-circle'"></i>
                </div>
                <div class="flex-grow-1">
                  <p class="mb-0 small fw-semibold text-slate-700" :style="!n.read ? 'color: #000' : ''">{{ n.text }}</p>
                  <small class="text-muted tiny">{{ n.time }}</small>
                </div>
              </div>
            </a>
          </div>
          <a href="#" class="dropdown-item text-center p-2 text-indigo small fw-bold">Voir tout le journal d'audit</a>
        </div>
      </div>
      
    
      <div class="nav-item dropdown border-start ps-3">
        <a href="#" class="nav-link dropdown-toggle d-flex align-items-center" data-bs-toggle="dropdown">
          <img class="rounded-circle me-lg-2 border" src="https://png.pngtree.com/png-vector/20221125/ourmid/pngtree-host-and-admin-marketing-job-vacancies-vector-png-image_6480101.png" style="width: 35px; height: 35px; object-fit: cover;">
          <span class="d-none d-lg-inline-flex text-slate-800 fw-bold small">Oumayma Matoui</span>
        </a>
        <div class="dropdown-menu dropdown-menu-end bg-white border-0 rounded-3 shadow m-0">
          <router-link to="/profile" class="dropdown-item small"><i class="fa fa-user me-2"></i>Mon Profil</router-link>
          <router-link to="/settings" class="dropdown-item small"><i class="fa fa-cog me-2"></i>Paramètres</router-link>
          <hr class="dropdown-divider">
          <router-link to="/login" class="dropdown-item small text-danger"><i class="fa fa-sign-out-alt me-2"></i>Déconnexion</router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useNotificationStore } from '@/stores/notification';
const notifStore = useNotificationStore();
</script>

<style scoped>
.bg-light-indigo { background-color: #f5f3ff; }
.text-indigo { color: #4f46e5; }
.notif-icon { width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 14px; }
.notif-icon.info { background: #eef2ff; color: #4f46e5; }
.notif-icon.alert { background: #fef2f2; color: #dc3545; }
.notif-icon.success { background: #f0fdf4; color: #22c55e; }
.tiny { font-size: 10px; }
</style>