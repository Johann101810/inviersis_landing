

    // Header efecto on scroll
    const nav = document.querySelector('.navbar');
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive:true });

    // Reveal on scroll (sin librerías externas)
    const revealEls = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries)=>{
      for(const e of entries){ if(e.isIntersecting){ e.target.classList.add('reveal-visible'); io.unobserve(e.target); } }
    }, { threshold:.2 });
    revealEls.forEach(el=> io.observe(el));