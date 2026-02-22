<template>
  <div class="d-flex admin-body">
    <AppSidebar />
    <div class="content flex-grow-1">
      <AppNavbar />
      <div class="p-4 pt-0">
        <h2 class="page-title text-slate-800 mb-4">Paramètres Organisation</h2>

        <div class="row g-4">
          <div class="col-lg-7">
            <div class="glass-card p-4 rounded-5 shadow-sm border-0">
              <h6 class="fw-bold text-slate-800 mb-4"><i class="fa fa-palette text-indigo me-2"></i>Personnalisation SaaS</h6>
              <div class="mb-3">
                <label class="small fw-bold text-muted">Nom de l'organisation</label>
                <input class="form-control-pro" value="EvaluaTech SARL">
              </div>
              <div class="mb-3">
                <label class="small fw-bold text-muted">Logo de l'entreprise</label>
                <div class="d-flex align-items-center mt-2">
                  <div class="bg-light p-3 rounded-4 me-3 border">LOGO</div>
                  <button class="btn btn-sm btn-outline-indigo">Changer le logo</button>
                </div>
              </div>
              <div class="mb-4">
                <label class="small fw-bold text-muted">Couleur Primaire (Branding)</label>
                <input type="color" class="form-control form-control-color w-100 border-0" value="#4f46e5">
              </div>
              <button class="btn btn-indigo w-100 py-2">Appliquer les changements</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.form-control-color { height: 45px; border-radius: 10px; cursor: pointer; }
</style>