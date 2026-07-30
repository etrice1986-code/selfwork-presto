
// .json: sta per Javascript Object Notificafion

// API: sono delle chiave che ci permettono di raggiungere un .json online

// fetch(): è una chiamata asincrona che ci permette di collegarci ad uno JSON e da  esso estrarne il dato sotto forma di promessa

// .then(): questo metodo ci permette di convertire la promis nel dato strutturale e di poterlo utilisare sur javascript


// 1. fetch() = mi collego al .json e ne ottengo una promise

// 2. then() = converto la promise in un dato strutturale JS

// 3. then() = utilizzare il dato ottenuto

// .json(): è un metodo delle promise che mi permette di convertirla in Ogetto js

fetch('./annunci.json').then( (response)=> response.json() ).then( (data)=>{

    // ordinare i prezzi  gia d l'inizio
    data.sort( (a, b)=> a.price - b.price);

    // catturiamo il radio wrapper
    let radioWrapper = document.querySelector('#radioWrapper');

    // Catturare la cardwrapper
    let cardWrapper = document.querySelector('#cardWrapper');

    function radioCreate(){
        
        let categories = data.map( (annuncio)=> annuncio.category );
       

        // // Evitare che le categorie  non si moltipicano
        // let uniqueCategories = [];

        // categories.forEach( (category)=>{
        //     if(  !uniqueCategories.includes(category)  ){
        //         uniqueCategories.push(category)

        //         console.log(uniqueCategories);
        //     }
        // });

        // set(): Classe che mi restituisce, partendo da un'array, un nuovo oggetto tipo set il quale contiene solo valori univoci e non  ci si puo repliccare

        
     /* METODO 1  set () */
     // let uniqueCategories = new Set(categories)
     // console.log(uniqueCategories);


     // Array.from(): mi permette di convertire un  array-like in un array
     
      /* METODO 2  Array.from */
        let uniqueCategories = Array.from(new Set(categories));
        
        uniqueCategories.forEach( (category)=>{

            let div = document.createElement('div');
            div.classList.add('form-check');
            div.innerHTML = `
            

            <input class="form-check-input" type="radio" name="Categories" id="${category}">
             <label class="form-check-label" for="${category}">
             ${category}
            </label>


            `;
            radioWrapper.appendChild(div);
        })




    }
    //lanciare la funzione
    radioCreate();


    // funzione che ci permette di troncare la parole se è troppo lunga
    function troncateWord(string){
        if(string.length > 15){
            return string.split('')[0] +'...';
        }else{
            return string;
        }
    }

    // funzione per la cardwrapper
    function showCards(array){
    cardWrapper.innerHTML = '';

    array.forEach((annuncio)=>{
        let div = document.createElement('div');
        div.classList.add('card-custom');

        // IMAGE
        let img = document.createElement('img');
        img.src = annuncio.image;
        img.alt = annuncio.name;
        img.classList.add('img-fluid', 'img-card');
        div.appendChild(img);

        // BADGE NEW (si id > 40 par exemple)
        let newIDs = [50, 51, 52];

if (newIDs.includes(annuncio.id)) {
    let badge = document.createElement('span');
    badge.classList.add('badge-new');
    badge.innerText = "NEW";
    div.appendChild(badge);
}


        // TEXTE
        let text = document.createElement('div');
        text.innerHTML = `
            <p class="h2" title="${annuncio.name}">
                ${troncateWord(annuncio.name)}
            </p>
            <p class="h4">${annuncio.category}</p>
            <p class="lead">${annuncio.price} €</p>
        `;
        div.appendChild(text);

        cardWrapper.appendChild(div);
    });
}

    //lanciare la funzione showCard
    showCards(data);


    // funzione per filtrare gli annuncli
     let radioButtons = document.querySelectorAll('.form-check-input')
    function filterByCategory(array){
         //in questa funzione ho bisogno di ottener un nuovo array partendo da data e agli elementi del nuovo array dovranno soddisfare la condizione per la quale la loro category sia uguale alla category che stiamo passando alla funzione

         //la categoria, voglio travarla partendo dalla lista di tutti i buttoni e usare il metodo  .find di array su questa lista. la condizione da utilizzare e' il bottone che possiede l'altributo checked
         
         
         
         // VERSIONE PASSO PER PASSO
         
         let arrayFromNodelist = Array.from(radioButtons);
         let button = arrayFromNodelist.find((button)=> button.checked);
         let categoria = button.id
         
         //  let categoria = Array.from(radioButtons).find((button)=> button.checked).id ;
        
        if(categoria != 'All'){
            let filtered = array.filter( (annuncio)=> annuncio.category == categoria );
            console.log(filtered);
            return filtered
            
        }else{
            // showCards(data);   // afficher tout
        return array;
    }

    }
    // // richiamare i filtri
    // filterByCategory('Musica')

    // richiamare i radio buttun
    // let radioButtons = document.querySelectorAll('.form-check-input');

    radioButtons.forEach( (button)=>{
        button.addEventListener('click', ()=>{
            globalFilter();

            

            // richiamare i filtri
            
            
        })
    });
     
    // catturare l'input
    let priceInput = document.querySelector('#priceInput')

    let priceValue = document.querySelector('#priceValue')

    //funzione prezzo
    function setPriceInput(){
        // dopo aver catturato l'input, voglio settare come proprietà max dello stesso i valore piu alto tra i price di ogni prodotto. per farlo avrò quindi bisogno di un array che contenga solo i prezzi,  quel punto lo ordino in maniera /ccrescente/decrescente e prendermi l'elemento con il valore piu alto
        let prices = data.map( (annuncio)=> +annuncio.price);
        //mettere i prezzi in ordine crescente
        prices.sort( (a,b)=> a - b)
        //mostrare prezzo piu alto
        let maxPrice = Math.ceil(prices.pop());
        priceInput.max = maxPrice;
        priceValue.innerHTML  = maxPrice;

        // per mettere anche il value al max
        priceInput.value = maxPrice;

        
    }
    setPriceInput();
    
    //filtrare il prezzo
    function filterByPrice(array){
        let filtered = array.filter( (annuncio)=> +annuncio.price <= priceInput.value);
        return filtered;
    }

    priceInput.addEventListener('input',()=>{
        priceValue.innerHTML  = priceInput.value
        globalFilter();

    })

    // input di parola
    let wordInput = document.querySelector('#wordInput');

    function filterByWord(array){
        let filtered = array.filter((annuncio)=> annuncio.name.toLowerCase().includes(wordInput.value.toLowerCase()));
        return filtered;

    }
    wordInput.addEventListener('input', ()=>{
        globalFilter();
    } )
    
    // quello  di qui abbiamo bisogno è che ad ogni evento scattino tutte e tre le funzioni di filtro ma non siano applicate e tre sull'ARRAY DATA bensi siano concatenate ad ognuna filtri, il resultato della funzione di filtro precedente
    function globalFilter(){
        let filteredByCategory = filterByCategory(data);// Array filtrato per categoria
        let filteredByPrice = filterByPrice(filteredByCategory);// array filtrato sia per  categoria che per prrezzo
        let filteredByWord = filterByWord(filteredByPrice);// un array filtrato per categoria prezzo e pure parola 
        showCards(filteredByWord);

    }
});

