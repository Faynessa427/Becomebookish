  let search = document.getElementById('search');
        let find = document.getElementById('find');
           find.addEventListener('click', function(){
            if (!search.value.trim()){
       document.getElementById('searchError').textContent=
                    "Search Invalid.";
                    return;
        }
  
            window.location.href = "searchresult.html";
          });
