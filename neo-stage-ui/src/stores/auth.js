import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
  state: () => {

    const savedUser = localStorage.getItem('user');
    let user = null;
    try {
      user = savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      user = null;
    }

    return {
      user: user,
      role: localStorage.getItem('role') || 'Candidat',
      token: localStorage.getItem('user_token') || null, 
    };
  },

  getters: {

    isAuthenticated: (state) => !!state.token,
    

    isSuperAdmin: (state) => state.role === 'SuperAdmin',
    isAdminEntreprise: (state) => state.role === 'AdminEntreprise',
    isFormateur: (state) => state.role === 'Formateur',
    isCandidat: (state) => state.role === 'Candidat',
  },

  actions: {
   
    setUser(userData, userRole, token) {
      this.user = userData;
      this.role = userRole;
      this.token = token;

      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('role', userRole);
      localStorage.setItem('user_token', token);
    },

   
    logout() {
      this.user = null;
      this.role = 'Candidat';
      this.token = null;


      localStorage.removeItem('user');
      localStorage.removeItem('role');
      localStorage.removeItem('user_token');
      
    
    }
  }
});