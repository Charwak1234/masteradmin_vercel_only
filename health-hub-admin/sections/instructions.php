<div class="section-card">


    <!-- HEADER -->

    <div class="section-header">

        <h2>

            <i class="fa-solid fa-circle-info"></i>

            Hospital Instructions

        </h2>

        <p>

            Add instructions that will be displayed to patients
            in the user module.

            Please provide information in all available languages.

        </p>

    </div>



    <!-- INFO BOX -->

    <div class="instruction-info">

        <i class="fa-solid fa-language"></i>

        <div>

            <h4>
                Multi Language Instructions
            </h4>

            <p>

                Enter the same instruction in English,
                Hindi and your regional language.

                These details will directly appear
                in the patient application.

            </p>

        </div>

    </div>



<form id="instructionForm">


<!-- ================= ENGLISH ================= -->

<div class="language-card">


    <div class="language-header english">

        <i class="fa-solid fa-earth-americas"></i>

        English

    </div>


    <div class="input-group">


        <label>
            Instruction Title (English)
        </label>


        <input

        type="text"

        id="englishTitle"

        name="english_title"

        placeholder="Enter instruction title">


    </div>



    <div class="input-group">


        <label>
            Instructions (English)
        </label>


        <textarea

        id="englishDescription"

        name="english_description"

        rows="8"

        placeholder="Write instructions here..."></textarea>


        <span class="counter"
        id="englishCount">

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

निर्देश शीर्षक (हिन्दी)

</label>


<input

type="text"

id="hindiTitle"

name="hindi_title"

placeholder="निर्देश का शीर्षक लिखें">


</div>




<div class="input-group">


<label>

निर्देश (हिन्दी)

</label>


<textarea

id="hindiDescription"

name="hindi_description"

rows="8"

placeholder="निर्देश लिखें..."></textarea>


<span class="counter"

id="hindiCount">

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

Instruction Title (Native Language)

</label>


<input

type="text"

id="regionalTitle"

name="regional_title"

placeholder="Enter regional language title">


</div>




<div class="input-group">


<label>

Instructions (Native Language)

</label>


<textarea

id="regionalDescription"

name="regional_description"

rows="8"

placeholder="Write regional instructions..."></textarea>


<span class="counter"

id="regionalCount">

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


Save Instructions


</button>


</div>



</form>


</div>