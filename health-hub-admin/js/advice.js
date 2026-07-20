/* =====================================================
        ADVICE MODULE
===================================================== */


function initializeAdvice(){



setupAdviceCounter(
"englishAdviceDescription",
"englishAdviceCount"
);



setupAdviceCounter(
"hindiAdviceDescription",
"hindiAdviceCount"
);



setupAdviceCounter(
"regionalAdviceDescription",
"regionalAdviceCount"
);



loadAdvice();


}





/* ============================================
        CHARACTER COUNTER
============================================ */


function setupAdviceCounter(fieldId,countId){


const field=document.getElementById(fieldId);

const counter=document.getElementById(countId);



if(!field)
return;



field.addEventListener(

"input",

()=>{


counter.innerHTML=

field.value.length+" / 1000";


}


);



}





/* ============================================
        LOAD EXISTING DATA
============================================ */


async function loadAdvice(){


/*

BACKEND


GET


/api/hospital/advice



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





/* ============================================
        SAVE ADVICE
============================================ */


document.addEventListener(

"submit",

function(event){


if(event.target.id!=="adviceForm")

return;



event.preventDefault();





const adviceData={



english:{


title:

document.getElementById(
"englishAdviceTitle"
).value,


description:

document.getElementById(
"englishAdviceDescription"
).value


},





hindi:{


title:

document.getElementById(
"hindiAdviceTitle"
).value,


description:

document.getElementById(
"hindiAdviceDescription"
).value


},






regional:{


title:

document.getElementById(
"regionalAdviceTitle"
).value,


description:

document.getElementById(
"regionalAdviceDescription"
).value


}


};





console.log(adviceData);





/*

BACKEND


POST


/api/hospital/advice


BODY


adviceData



After success:


showSuccessModal([

"Hospital advice saved successfully.",

"Patients will see this advice in the user module."

]);


*/





showSuccessModal([

"Hospital advice saved successfully.",

"This information will be available in the user module."

]);



});