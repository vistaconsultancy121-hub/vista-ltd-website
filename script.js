// script.js - small interactivity: mobile nav toggle, smooth scrolling, basic validation
document.addEventListener('DOMContentLoaded', function(){
  // nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var navList = document.getElementById('nav-list');
  toggle && toggle.addEventListener('click', function(){
    var expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', (!expanded).toString());
    if(navList.style.display === 'block'){ navList.style.display = ''; }
    else { navList.style.display = 'block'; }
  });

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
    anchor.addEventListener('click', function(e){
      var targetId = this.getAttribute('href').slice(1);
      var target = document.getElementById(targetId);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // close mobile nav
        if(window.innerWidth < 640 && navList){ navList.style.display=''; toggle && toggle.setAttribute('aria-expanded','false');}
      }
    });
  });

  // contact form: basic client-side check and mailto fallback
  var form = document.getElementById('contactForm');
  form && form.addEventListener('submit', function(e){
    // simple validation
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();
    if(!name || !email || !message){
      e.preventDefault();
      alert('Please complete name, email and message before sending.');
      return false;
    }
    // For better UX, user can be guided to use mailto (form action uses mailto)
    // Note: actual server-side processing requires a backend or form provider.
    return true;
  });

});
