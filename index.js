const nav = document.getElementById('galeria'); 

const img = nav.querySelectorAll('img'); 

imagens.forEach(img => { 
    img.addEventListener('click', () => {
       
        if (img.classList.contains('ativo')) 
       
        

        imagens.forEach(i => {
            i.classList.remove('ativo')
        });
        
        img.classList.add('ativo');
        nav.classList.add('ativo');

    });
});
   
 