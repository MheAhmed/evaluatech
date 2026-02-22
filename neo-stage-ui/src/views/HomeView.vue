<template>
  <div>

    <div id="js-preloader" class="js-preloader">
      <div class="preloader-inner">
        <span class="dot"></span>
        <div class="dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>

    <header class="header-area header-sticky wow slideInDown" data-wow-duration="0.75s" data-wow-delay="0s">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <nav class="main-nav">
              <a href="/" class="logo">
                
                <h3 class="mt-3 text-primary fw-bold">Evalua<span class="text-dark">Tech</span></h3>
              </a>
              <ul class="nav">
                <li class="scroll-to-section"><a href="#top" class="active">Accueil</a></li>
                <li class="scroll-to-section"><a href="#services">Services</a></li>
                <li class="scroll-to-section"><a href="#about">À propos</a></li>
                <li class="scroll-to-section"><router-link to="/pricing">Tarifs</router-link></li>
                <li><div class="gradient-button">
                  <router-link to="/login"><i class="fa fa-sign-in-alt"></i> Connexion</router-link>
                </div></li> 
              </ul>        
              <a class='menu-trigger'><span>Menu</span></a>
            </nav>
          </div>
        </div>
      </div>
    </header>


    <div class="main-banner wow fadeIn" id="top" data-wow-duration="1s" data-wow-delay="0.5s">
      <div class="container">
        <div class="row">
          <div class="col-lg-12">
            <div class="row">
              <div class="col-lg-6 align-self-center">
                <div class="left-content show-up header-text wow fadeInLeft" data-wow-duration="1s" data-wow-delay="1s">
                  <div class="row">
                    <div class="col-lg-12">
                      <h2>Révolutionnez vos évaluations avec l'IA</h2>
                      <p>EvaluaTech est une plateforme SaaS d'évaluation technique et comportementale. Automatisez la création de tests, analysez les compétences en temps réel et identifiez les meilleurs potentiels grâce à notre moteur IA.</p>
                    </div>
                    <div class="col-lg-12">
                      <div class="white-button scroll-to-section">
                        <router-link to="/login">Essai Gratuit EvaluaTech <i class="fa fa-magic"></i></router-link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-lg-6">
                <div class="right-image wow fadeInRight" data-wow-duration="1s" data-wow-delay="0.5s">
                  <img src="/assets/images/slider-dec.png" alt="EvaluaTech Illustration">
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

   
    <div id="services" class="services section">
      <div class="container">
        <div class="row">
          <div class="col-lg-8 offset-lg-2">
            <div class="section-heading wow fadeInDown" data-wow-duration="1s" data-wow-delay="0.5s">
              <h4>Pourquoi choisir <em>EvaluaTech</em> ?</h4>
              <img src="/assets/images/heading-line-dec.png" alt="">
              <p>Une solution intelligente pour industrialiser vos processus d'évaluation technique, académique et professionnelle.</p>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-lg-3">
            <div class="service-item first-service">
              <div class="icon"></div>
              <h4>Banque de Questions</h4>
              <p>Une bibliothèque structurée par thèmes, niveaux de complexité et prérequis gérée par IA.</p>
            </div>
          </div>
          <div class="col-lg-3">
            <div class="service-item second-service">
              <div class="icon"></div>
              <h4>Surveillance IA</h4>
              <p>Système anti-triche intégré pour garantir l'équité et la fiabilité de chaque passage.</p>
            </div>
          </div>
          <div class="col-lg-3">
            <div class="service-item third-service">
              <div class="icon"></div>
              <h4>Rapports Détaillés</h4>
              <p>Analyses automatiques des scores et recommandations d'amélioration personnalisées.</p>
            </div>
          </div>
          <div class="col-lg-3">
            <div class="service-item fourth-service">
              <div class="icon"></div>
              <h4>Multi-Entreprises</h4>
              <p>Architecture SaaS permettant une gestion isolée pour chaque organisation ou formateur.</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div id="about" class="about-us section">
      <div class="container">
        <div class="row">
          <div class="col-lg-6 align-self-center">
            <div class="section-heading">
              <h4>À propos d'<em>EvaluaTech</em></h4>
              <img src="/assets/images/heading-line-dec.png" alt="">
              <p>Notre mission est de digitaliser le cycle de l'évaluation en offrant une traçabilité totale et une analyse objective des compétences.</p>
            </div>
            <div class="row">
              <div class="col-lg-12">
                <p>EvaluaTech utilise l'Intelligence Artificielle pour générer du contenu pertinent et fournir aux candidats des axes de progression précis basés sur leurs performances réelles.</p>
                <div class="gradient-button">
                  <router-link to="/pricing">Découvrir nos solutions</router-link>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="right-image">
              <img src="/assets/images/about-right-dec.png" alt="EvaluaTech AI">
            </div>
          </div>
        </div>
      </div>
    </div>
    <footer id="newsletter">
      <div class="container">
        <div class="row">
          <div class="col-lg-3">
            <div class="footer-widget">
              <h4>Contactez EvaluaTech</h4>
              <p>Plateforme SaaS - PFE 2026</p>
              <p><a href="#">contact@evaluatech.tn</a></p>
            </div>
          </div>
          <div class="col-lg-3">
            <div class="footer-widget">
              <h4>Navigation</h4>
              <ul>
                <li><a href="#">Accueil</a></li>
                <li><a href="#services">Services</a></li>
                <li><router-link to="/pricing">Tarification</router-link></li>
              </ul>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="footer-widget">
              <h4>Innovation Éducative</h4>
              <p>EvaluaTech est un projet SaaS innovant conçu pour moderniser l'évaluation des compétences à travers l'industrialisation du contenu assistée par l'IA.</p>
            </div>
          </div>
          <div class="col-lg-12">
            <div class="copyright-text">
              <p>Copyright © 2026 EvaluaTech IA. Tous droits réservés.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';

onMounted(() => {

  setTimeout(() => {
    const preloader = document.getElementById('js-preloader');
    if (preloader) {
      preloader.style.display = 'none';
    }
  }, 500);


  if (window.WOW) {
    new window.WOW().init();
  }
});
</script>

<style scoped>
.header-area {
  z-index: 1000;
}
.main-banner {
  padding-top: 150px;
}
.logo h3 {
    line-height: 80px;
}
</style>