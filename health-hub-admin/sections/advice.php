<div class="section-card">


<div class="section-header">

<h2>

<i class="fa-solid fa-hand-holding-medical"></i>

Hospital Advice

</h2>


<p>

Add health advice, precautions and recommendations
that will be displayed to patients in the user module.

</p>


</div>





<!-- INFORMATION BOX -->


<div class="advice-info">


<i class="fa-solid fa-language"></i>


<div>

<h4>

Multi Language Health Advice

</h4>


<p>

Provide advice in English, Hindi and your regional
language so every patient can understand easily.

</p>


</div>


</div>





<form id="adviceForm">





<!-- ================= ENGLISH ================= -->


<div class="language-card">



<div class="language-header english">


<i class="fa-solid fa-earth-americas"></i>


English


</div>




<div class="input-group">


<label>

Advice Title (English)

</label>


<input

type="text"

id="englishAdviceTitle"

name="english_advice_title"

placeholder="Enter advice title">


</div>





<div class="input-group">


<label>

Health Advice (English)

</label>



<textarea

id="englishAdviceDescription"

name="english_advice_description"

rows="8"

placeholder="Write health advice here...">

</textarea>


<span

class="counter"

id="englishAdviceCount">

0 / 1000

</span>


</div>



</div>







<!-- ================= HINDI ================= -->



<div class="language-card">



<div class="language-header hindi">


<i class="fa-solid fa-language"></i>


हिन्दी


</div>




<div class="input-group">


<label>

सलाह शीर्षक (हिन्दी)

</label>


<input

type="text"

id="hindiAdviceTitle"

name="hindi_advice_title"

placeholder="सलाह का शीर्षक लिखें">


</div>





<div class="input-group">


<label>

स्वास्थ्य सलाह (हिन्दी)

</label>



<textarea

id="hindiAdviceDescription"

name="hindi_advice_description"

rows="8"

placeholder="स्वास्थ्य सलाह लिखें...">

</textarea>


<span

class="counter"

id="hindiAdviceCount">

0 / 1000

</span>


</div>



</div>









<!-- ================= REGIONAL ================= -->



<div class="language-card">



<div class="language-header regional">


<i class="fa-solid fa-globe"></i>


Regional Language


</div>





<div class="input-group">


<label>

Advice Title (Native Language)

</label>


<input

type="text"

id="regionalAdviceTitle"

name="regional_advice_title"

placeholder="Enter regional language title">


</div>






<div class="input-group">


<label>

Health Advice (Native Language)

</label>


<textarea

id="regionalAdviceDescription"

name="regional_advice_description"

rows="8"

placeholder="Write regional health advice...">

</textarea>


<span

class="counter"

id="regionalAdviceCount">

0 / 1000

</span>


</div>



</div>






<!-- BUTTONS -->


<div class="button-row">


<button

type="reset"

class="secondary-btn">


Reset


</button>




<button

type="submit"

class="primary-btn">


<i class="fa-solid fa-save"></i>


Save Advice


</button>



</div>



</form>



</div>