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

input_photo.addEventListener( "change", ()=> {
    const file = input_photo.files[0];
    if(!file) return;

    preview_photo.src = URL.createObjectURL(file);
})


const paper = document.querySelector("#paper");
document.querySelectorAll("[data-template]").forEach(button =>{
    button.addEventListener("click", ()=>{
        paper.className = `paper template-${button.dataset.template}`;
    });
});