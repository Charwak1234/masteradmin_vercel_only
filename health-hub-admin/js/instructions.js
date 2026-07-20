/* =====================================================
        INSTRUCTIONS MODULE
===================================================== */


function initializeInstructions(){


    setupCounter(
        "englishDescription",
        "englishCount"
    );


    setupCounter(
        "hindiDescription",
        "hindiCount"
    );


    setupCounter(
        "regionalDescription",
        "regionalCount"
    );



    loadInstructions();



}





/* =====================================================
        CHARACTER COUNTER
===================================================== */


function setupCounter(input,count){


const field=document.getElementById(input);

const counter=document.getElementById(count);



if(!field)
return;



field.addEventListener(

"input",

()=>{


counter.innerHTML =

field.value.length+" / 1000";


}


);


}





/* =====================================================
        LOAD DATA FROM DATABASE
===================================================== */


async function loadInstructions(){


/*

BACKEND API

GET

/api/hospital/instructions


Expected Response


{

english:{
title:"",
description:""
},

hindi:{
title:"",
description:""
},

regional:{
title:"",
description:""
}

}


*/



}





/* =====================================================
        SAVE
===================================================== */


document.addEventListener(

"submit",

function(event){


if(event.target.id !== "instructionForm")

return;



event.preventDefault();



const data={


english:{

title:
document.getElementById("englishTitle").value,

description:
document.getElementById("englishDescription").value

},



hindi:{


title:
document.getElementById("hindiTitle").value,


description:
document.getElementById("hindiDescription").value


},



regional:{


title:
document.getElementById("regionalTitle").value,


description:
document.getElementById("regionalDescription").value


}


};





console.log(data);



/*

BACKEND


POST

/api/hospital/instructions


BODY


data


After success:


showSuccessModal([
"Instructions saved successfully.",
"Patients will see these instructions."
])


*/



showSuccessModal([

"Hospital instructions saved successfully.",

"These instructions will be available in the user module."

]);



});

