function connect(inputID,previewID,placeholder){
    const input = document.querySelector(`#${inputID}`);
    const preview = document.querySelector(`#${previewID}`);

    input.addEventListener("input", ()=> {
        preview.textContent = input.value || placeholder;
    });
}

connect("name","pname","YOUR NAME");
connect("job", "pjob", "Profession title");
connect("number", "pnumber", "Mobile number");
connect("email", "pemail", "E-mail");
connect("address", "paddress", "ADDRESS");
connect("about-me", "pabout-me", "ABOUT ME");
connect("company", "pcompany", "Comapany");
connect("oldjob", "poldjob", "JOB ROLE");
connect("year", "pyear", "2022-2026");
connect("exp-summary", "pexp-summary", "summary");
connect("college", "pcollege", "Degree and institute");
connect("certificate", "pcertificate", "certifications");
connect("reference", "preference", "reference name and email");
connect("language", "planguage", "english");


const skills_input = document.querySelector("#skills")
const skills_list = document.querySelector("#pskills")
skills_input.addEventListener("input", ()=> {
    const skills = skills_input.value
    .split(",")
    .map(skills => skills.trim())
    .filter(skills => skills!=="");

    skills_list.replaceChildren(
        ...skills.map(skills=>{
            const item1 = document.createElement("li");
            item1.textContent = skills;
            return item1;
        })
    );
});



const language_input = document.querySelector("#language")
const language_list = document.querySelector("#planguage")
language_input.addEventListener("input", ()=> {
    const language = language_input.value
    .split(",")
    .map(language => language.trim())
    .filter(language => language!=="");

    language_list.replaceChildren(
        ...language.map(language=>{
            const item2 = document.createElement("span");
            item2.className = "language-item";
            item2.textContent = language;
            return item2;
        })
    );
});




const input_photo = document.querySelector("#photo");
const preview_photo = document.querySelector("#pphoto");

const saved_photo=localStorage.getItem('resumephoto');
if(saved_photo) {preview_photo.src=saved_photo;}

input_photo.addEventListener( "change", ()=> {
    const file = input_photo.files[0];
    if(!file) return;

    const reader = new FileReader();

    reader.addEventListener("load", ()=> {
        preview_photo.src = reader.result;
        localStorage.setItem('resumephoto',reader.result);

    });
    reader.readAsDataURL(file);
});


const paper = document.querySelector("#paper");
document.querySelectorAll("[data-template]").forEach(button =>{
    button.addEventListener("click", ()=>{
        paper.className = `paper template-${button.dataset.template}`;
    });
});


const fieldIDs = ["name", "number", "email", "job", "address",
  "about-me", "company", "oldjob", "year", "exp-summary",
  "college", "certificate", "reference", "language", "skills"];

function saveresume(){
    const resume = {};

    fieldIDs.forEach( id => {
        const field = document.getElementById(id);
        if(field) resume[id] = field.value;
    });

    localStorage.setItem("resumedata", JSON.stringify(resume));
}

fieldIDs.forEach(id => {
    document.getElementById(id)?.addEventListener("input",saveresume);
});

const savedResume = JSON.parse(localStorage.getItem("resumedata") || "{}");

fieldIDs.forEach(id => {
  const field = document.getElementById(id);
  if (field && savedResume[id] !== undefined) {
    field.value = savedResume[id];
    field.dispatchEvent(new Event("input", { bubbles: true }));
  }
});


const accentPicker = document.querySelector("#picker");
const fontPicker = document.querySelector("#font");

function applyCustomization() {
  paper.style.setProperty("--accent-color", accentPicker.value);
  paper.style.setProperty("--resume-font", fontPicker.value);

  localStorage.setItem("resumeAccent", accentPicker.value);
  localStorage.setItem("resumeFont", fontPicker.value);
}

accentPicker.value = localStorage.getItem("resumeAccent") || "#246887";
fontPicker.value = localStorage.getItem("resumeFont") || "Georgia, serif";

applyCustomization();

accentPicker.addEventListener("input", applyCustomization);
fontPicker.addEventListener("change", applyCustomization);