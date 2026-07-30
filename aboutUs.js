let opener = document.querySelector('.opener');

let circle = document.querySelector('.circle')
let teachers = [
    {name: 'Matteo', description: 'Docente Frontend di Hackademy 60, specializzato in sviluppo web moderno.', URL:"./media/image1.png"},
    {name: 'Marco', description: 'Docente Frontend e responsabile del percorso Hackademy 60, esperto in metodologie didattiche.', URL:"./media/image2.png"},
    {name: 'Nicola', description: 'Docente Frontend di Hackademy 60, con esperienza nella progettazione di interfacce intuitive.', URL:"./media/image3.png"},
    {name: 'Davide', description: 'Docente Backend di Hackademy 60, specializzato in architetture server e database.', URL:"./media/image4.png"},

];

teachers.forEach((docente)=>{
    let div = document.createElement('div');
    div.classList.add('moved');
    div.style.backgroundImage = `url(${docente.URL})`; // ← CORRECTION
    circle.appendChild(div);
});

let movedDivs = document.querySelectorAll('.moved')

let check = false;
opener.addEventListener('click', ()=>{
    if(check == false){
        opener.style.transform = `rotate(45deg)`,
        movedDivs.forEach((moved, i)=>{
        let angle = (360 * i) /  movedDivs.length;
        moved.style.transform =`rotate(${angle}deg)translate(150px) rotate(-${angle}deg)`;
    });
    check = true

    }else{
        check = false;
        opener.style.transform = ``;
        movedDivs.forEach((moved, i)=>{
        let angle = (360 * i) /  movedDivs.length;
        moved.style.transform =``
    });
     
     cardWrapper.innerHTML = '';
    }
});

// let flipcard = document.querySelector('.flipcard');
let innerface = document.querySelector('.inner-face');
let cardName = document.querySelector('#cardName');

let cardDescription =document.querySelector('#cardDescription');

let flipcard = document.querySelector('.flipcard ');

let cardWrapper = document.querySelector('#cardWrapper');

movedDivs.forEach((moved, i)=> {
    moved.addEventListener('click', ()=>{
        // flipcard.classList.remove('d-none')
        let docente = teachers[i];
        cardWrapper.innerHTML =  '';

        // console.log(teachers[i])
        // flipcard.style.backgroundImage =`url(${docente.URL})`;

        let div = document.createElement('div');
        div.classList.add('flipcard');
        div.innerHTML = `
        
        
        <div class="inner">
        <div class="inner-face"></div>
        <div class="inner-back">
        <p id="cardName" class="h4">${docente.name}</p>
        <p id="cardDescription" class="lead">${docente.description}</p>
        
        </div>
        
        `;
        cardWrapper.appendChild(div);
        
        let innerface = document.querySelector('.inner-face');
        
        
        innerface.style.backgroundImage = `url(${docente.URL})`;
        // cardName.innerHTML = docente.name;
        // cardDescription.innerHTML = docente.description;
        
        
        
    });
    
})

