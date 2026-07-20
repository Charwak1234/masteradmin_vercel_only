const services=[

{
id:1,
name:"24×7 Emergency",
description:"Round the clock emergency medical services.",
image:"https://placehold.co/400x250?text=Emergency",
selected:false
},

{
id:2,
name:"Online Consultation",
description:"Consult doctors online.",
image:"https://placehold.co/400x250?text=Consultation",
selected:false
},

{
id:3,
name:"Home Care",
description:"Medical services at home.",
image:"https://placehold.co/400x250?text=Home+Care",
selected:false
},

{
id:4,
name:"Vaccination",
description:"Routine immunization services.",
image:"https://placehold.co/400x250?text=Vaccination",
selected:false
},

{
id:5,
name:"Health Checkup",
description:"Complete body health packages.",
image:"https://placehold.co/400x250?text=Health+Checkup",
selected:false
},

{
id:6,
name:"Telemedicine",
description:"Remote healthcare consultation.",
image:"https://placehold.co/400x250?text=Telemedicine",
selected:false
}

];
function initializeServices(){

    loadServices();

}
function loadServices(){

    const grid=document.getElementById("serviceGrid");

    grid.innerHTML="";

    services.forEach(item=>{

        grid.innerHTML+=`

        <div
            class="service-card-new ${item.selected?"selected":""}"
            data-id="${item.id}">

            <div class="service-tick">

                <i class="fa-solid fa-check"></i>

            </div>

            <img
                src="${item.image}"
                class="service-image"
                alt="${item.name}">

            <div class="service-content">

                <h3>

                    ${item.name}

                </h3>



                <div class="service-available">

                    <i class="fa-solid fa-circle-check"></i>

                    Available

                </div>

            </div>

        </div>

        `;

    });

    initializeServiceSelection();

}
function initializeServiceSelection(){

    document.querySelectorAll(".service-card-new")

    .forEach(card=>{

        card.addEventListener(

            "click",

            ()=>{

                card.classList.toggle("selected");

            }

        );

    });

}
/*
Backend can call

applySelectedServices([2,5,7]);

*/

function applySelectedServices(ids){

    document.querySelectorAll(".service-card-new")

    .forEach(card=>{

        const id=Number(card.dataset.id);

        if(ids.includes(id)){

            card.classList.add("selected");

        }

    });

}
document.addEventListener(

"click",

function(e){

if(e.target.closest("#saveServices")){

const selected=[];

document.querySelectorAll(

".service-card-new.selected"

)

.forEach(card=>{

selected.push(

Number(card.dataset.id)

);

});

console.log(selected);

/*

BACKEND

POST

{

service_ids:selected

}

*/

showSuccessModal([

"Services saved successfully."

]);

}

});