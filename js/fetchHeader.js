// Ajax Fetch Request for header
fetch('../partials/header.html')
    .then(res => res.text())
    .then(data => {
      document.getElementById('header').innerHTML = data;

      // Gets the path to the url 
      let currentPage = window.location.pathname.split('/').pop();
      
      if (currentPage === "" || currentPage === '/'){
        currentPage = 'index.html';
      }

      let currentFull = currentPage + window.location.hash;

      // Removes Hardcoded classes for active:class effect 
      document.querySelectorAll('#header nav a').forEach((a)=> a.classList.remove('on'));

      let exactMatch = null;
      let pageOnlyMatch = null;

      // 1. FIRST LOOP: Just find the matches, don't add anything yet
      document.querySelectorAll('#header nav a').forEach((link)=>{
        let href = link.getAttribute('href');
        if(!href || href === "#") return;

        if(href === currentFull){
            exactMatch = link;
        }

        // This was missing - this is the fallback
        if(href.split('#')[0] === currentPage && !pageOnlyMatch){
            pageOnlyMatch = link;
        }
      });

      // 2. AFTER the loop: Pick ONE link only
      let activeLink = exactMatch || pageOnlyMatch;

      if(activeLink){
          activeLink.classList.add('on');

          // 3. If it's in a dropdown, also highlight parent (About Us / Care)
          let dropdownParent = activeLink.closest('li.dd');
          if(dropdownParent){
              let parentLink = dropdownParent.querySelector(':scope > a');
              if(parentLink){
                  parentLink.classList.add('on');
              }
          }
      }
      
});