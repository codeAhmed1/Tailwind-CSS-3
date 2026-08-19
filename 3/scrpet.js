  const bet = document.querySelector("#menu-toggle");
  const mobileMenu = document.querySelector("#mobile-menu");


  const openIcon = document.getElementById('icon-open');
  const closeIcon = document.getElementById('icon-close');


  // new 
    const bodyyy = document.querySelector("#body");


  function go() {

    mobileMenu.classList.toggle("hidden");
    openIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');

    bodyyy.classList.toggle("overflow-hidden");

    
  }


