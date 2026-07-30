let navbar = document.querySelector('#navbar');

let links = document.querySelectorAll('.nav-link');

let logoNavbar = document.querySelector('#logoNavbar');
// console.dir(logoNavbar)

let lightsaber = document.querySelector('#lightsaber');
let collapse = document.querySelector('#collapse');
let check = false


window.addEventListener('scroll', ()=>{
    let scrolled = window.scrollY;
    if(scrolled > 0){
        navbar.classList.remove('bg-black');
        navbar.classList.add('bg-yelow');
        navbar.style.height=  '70px'
        links.forEach( (link)=>{
            link.style.color = 'var(--black)';


        collapse.classList.remove('bg-black');
        collapse.classList.add('bg-yelow');

        });
        //cambiamento colore logo
        logoNavbar.src = 
       'http://127.0.0.1:5500/media/logo-black.png';

       lightsaber.src = 
       'http://127.0.0.1:5500/media/lightsaber-black.png';
        

    }else{
        navbar.classList.add('bg-black');
        navbar.classList.remove('bg-yelow');
        navbar.style.height= '140px'
        links.forEach( (link)=>{
            link.style.color = 'var(--yelow)';
        
        collapse.classList.add('bg-black');
        collapse.classList.remove('bg-yelow');

        });
        //cambiamento colore logo
        logoNavbar.src = 
       'http://127.0.0.1:5500/media/logo-yelow.png';

        lightsaber.src = 
       'http://127.0.0.1:5500/media/lightsaber-yelow.png';
    }
})

lightsaber.addEventListener('click',()=>{

    if(check == false){
        lightsaber.style.transform = `rotate(-90deg)`
        check = true;

    }else{
        lightsaber.style.transform = `rotate(0deg)`
        check = false;
    }
})
// console.log(window.scrollY)

//Chiamate Asincrone: sono delle istruzioni le quali non vengono eseguite al caricamento della pagina MA aspettano che l'intera pagina venga caricata, e dopo scatano le chiamate Asincrone

//setIntervale(): crea un loop infinito in cui possiamo gestire la durata delle singole iterazioni

//Il setInterval() è una funzione che vuole due parametri. Il primo parametro è la callback.   Il secondo parametro è l'intervale di tempo che deve passare tra una itrazione e l'altro

//clearInterval(): ha lo scopo di pulire un intervallo
let firstNumber = document.querySelector('#firstNumber');
let secondNumber = document.querySelector
('#secondNumber');

let confirm = true;

function createInterval(n, element, time){
    let counter = 0
    
    let interval = setInterval( ()=> {
    
        if(counter < n){
           counter++
           element.innerHTML = counter;
        

   

       }else{
          console.log('Adesso mi fermo');
          clearInterval(interval);
    }
}, time);

setTimeout( ()=>{
    confirm = true;

},  8000);


}

// createInterval(100, firstNumber, 100);
// createInterval( 200,secondNumber,50);
// createInterval(300,thirdNumber, 20);

// IntersectionObserver: è una Classe del Browser che si occupa di far scatare una funzione nel momento in cui nel browser sono visibili gli elementi html che noi gli indichiamo

// new: è una keyword che mi permette di generare un oggetto partente da un Classe


// setTimeout; fa partire un blocco di istruzioni dopo tot secondi

//nella variabile, stiamo creando una classe di IntersectionObserver

//in questo oggetto scatta una callback la quale accetta un qualsiasi numero di parametri e gli salva nel parametro formale entries che è un array.
let observer = new IntersectionObserver( (entries)=>{
    //entries = [] con tutti i parametri che passi

    entries.forEach( (entry)=>{

        if(entry.isIntersecting && confirm){
            
           createInterval(100, firstNumber, 100);
           createInterval( 200,secondNumber,50);
           createInterval(300,thirdNumber, 20);
           confirm = false;
            
        }
    })

});

observer.observe(firstNumber);



let reviews = [
    {user: 'Matteo',description: `il piu' bel sito di annunci al mondo`, rank: 5 },

    {user: 'Alin',description: `veramente non mi da di niente`, rank: 1},

    {user: 'Michael',description: `mi piace tranne per star trek`, rank: 3 },

    {user: 'Arina',description: `star wars è meglio`, rank: 5 },
]


/* 
star = [
  div il primo a l'indice Matteo
  div il secondo a l'indice  de Alin
  div il terzo a l'indice di Michael
  div il quarto a l'indice di Arina

]
 */
let swiperWrapper = document.querySelector('.swiper-wrapper');

reviews.forEach( (recensione)=> {
    let div = document.createElement('div');
    div.classList.add('swiper-slide');
    div.innerHTML = `
    
<div class="card-review">
    <p class="lead text-center">${recensione.description} </p>
    <p class="h4 text-center"> ${recensione.user}  </p>

    <div class="d-flex justify-content-center star">
    
    </div>
</div>
    
    
    `;

    swiperWrapper.appendChild(div);
});

let stars = document.querySelectorAll('.star');

//<i class="fa-solid fa-star"></i>

stars.forEach( (star, index)=> {
   
    for(let i = 1; i <= reviews[index].rank; i++){
        let icon = document.createElement('i');
        icon.classList.add('fa-solid', 'fa-star')
        star.appendChild(icon);
    }

    let difference = 5 - reviews[index].rank;

    for(let i = 1; i <= difference; i++){
        let icon = document.createElement('i');
        icon.classList.add('fa-regular', 'fa-star')
        star.appendChild(icon);
    }
});

// Swiper
const swiper = new Swiper('.swiper', {
  // Optional parameters
//   direction: 'vertical',
   effect: 'flip',
  grabCursor: true,
  loop: true,

//   // If we need pagination
//   pagination: {
//     el: '.swiper-pagination',
//   },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  autoplay: {
     delay: 2000,
     disableOnInteraction: false,
 },

//   // And if we need scrollbar
//   scrollbar: {
//     el: '.swiper-scrollbar',
//   },
});

