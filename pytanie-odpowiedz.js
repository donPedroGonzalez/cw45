var questions, answers, hints;
window.onload = onPageLoad();

function onPageLoad()
{   
    document.getElementById("button").disabled = true;
    let reloadButton = document.getElementById("reloadPage");
    reloadButton.addEventListener("click", clearForm);

    var exerciceBody = document.getElementById("exercice-wrapper");
    questions = [ "Traduis les phrases et utilise", "W mieście jest piękny park.", "Most znajduje się nad rzeką.", "Muzeum jest obok uniwersytetu.", "Mieszkam w wysokim budynku.", "Na skrzyżowaniu jest kawiarnia.", "W ogrodzie stoi posąg.", "Ten wieżowiec ma 30 pięter.", "Informacja turystyczna jest naprzeciwko baru.", "Restauracja znajduje się w tym kwartale.", "Czy w pobliżu jest jakiś sklep?", "Spotkajmy się w *restauracji-browarze* o 19:00.", "Park jest między muzeum a uniwersytetem.", "Szukam informacji turystycznej.", "Most jest bardzo stary i piękny.", "W tym ogrodzie rosną róże." ];
    answers = [ "le vocabulaire de la ville", "Il y a un beau parc en ville|En ville il y a un beau parc", "Le pont se trouve sur le fleuve", "Le musée est à côté de l'université", "J'habite dans un grand immeuble", "Il y a un café au carrefour|Au carrefour il y a un café", "Il y a une statue dans le jardin|Dans le jardin il y a une statue", "Ce gratte-ciel a 30 étages", "L'office de tourisme est en face du bar|L'office de tourisme se trouve en face du bar", "Le restaurant se trouve dans ce pâté de maisons.", "Est-ce qu'il y a un magasin près d'ici ?", "Retrouvons-nous à la brasserie à 19h00|Retrouvons-nous à la brasserie à 19 heures", "Le parc est entre le musée et l'université|Le parc se trouve entre le musée et l'université", "Je cherche un office de tourisme|Je cherche l'office de tourisme", "Le pont est très vieux et beau", "Dans ce jardin il y a des roses|Il y a des roses dans ce jardin" ];
    hints = [ "La ville", "beau = piękny", "sur = nad", "à côté de = obok", "grand = wysoki", "au = na (à+le)", "dans = w", "étage = piętro", "en face de", "ce = ten", "près d'ici", "retrouvons-nous", "entre = między", "chercher = szukać", "vieux = stary", "roses = róże, il y a" ];

    var myForm = document.createElement("form");
    myForm.setAttribute("id", "myExercice"); 
    document.getElementById("premiere-consigne").innerText = questions[0];
    document.getElementById("deuxieme-consigne").innerText = answers[0];
    document.getElementById("footer-cat-info").innerText = hints[0];

    // Creating a form with questions, inputs and hints
    var newItemLabel, newItemInput;

    for(var i = 1; i < questions.length; i++)
    {
        newItemLabel = document.createElement("label");
        newItemLabel.setAttribute("for", "item"+i);
        //newItemLabel.innerText = questions[i] + " (" + hints[i] + ")";
        newItemLabel.innerText = questions[i] + "  ";
        newHintSubItem = document.createElement("span")
        newHintSubItem.innerText =  "(" + hints[i] + ")";
        newHintSubItem.setAttribute("style", "font-style: italic; font-size:12pt;")
        var paragraph = document.createElement("p");
        paragraph.appendChild(newItemLabel);
        paragraph.appendChild(newHintSubItem);
        myForm.appendChild(paragraph);   
        newItemInput = document.createElement("input");
        newItemInput.setAttribute("type", "text");        
        newItemInput.setAttribute("name", "item"+i);
        newItemInput.setAttribute("id", "item"+i);
        newItemInput.setAttribute("style", "min-width: 450px; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-size:16pt;");
        var paragraph = document.createElement("p");        
        paragraph.setAttribute("id", "par" + i);
        paragraph.appendChild(newItemInput);
        myForm.appendChild(paragraph); 
    }
    exerciceBody.appendChild(myForm);

    // Creating the virtual keyboard

    var inputs = document.getElementById("myExercice").getElementsByTagName("input");
    var keyb = document.getElementById("keyboard");    
    var keybKeys = keyb.getElementsByTagName("input");
    var exTitleWindow = document.getElementById("main-window-title");
    var keybReset = document.getElementById("reset-keyboard");
    var keybActivate = document.getElementById("activate-keyboard");
    keybReset.addEventListener("click", keyboardDeactivation);  
    keybActivate.addEventListener("click", keyboardReactivation);  

    for(var k=0; k < inputs.length; k++)
    {
        //let activateInput = keyboardActivation.bind(inputs[k]);
        // inputs[k].addEventListener("onclick", activateInput());
        inputs[k].addEventListener("click", keyboardActivation);
    }
    function keyboardActivation(e)
    {
        // console.log("this: " + this);
        // console.log("this.getBoundingClientRect-right: " + this.getBoundingClientRect().right);
        // console.log("this.getBoundingClientRect-top: " + this.getBoundingClientRect().top);
        // console.log("this.getAttribute-left: " + this.getAttribute("left"));
                
        var self = this;
        /*keyb.style.display = "block";*/
        keyb.setAttribute("class", "");
        keybReset.setAttribute("class", "");
        // keyb.style.top = Number(e.clientY + -105) + "px";
        keyb.style.top = Number(this.getBoundingClientRect().top) + "px";
        // console.log("onclick-pageY: " + e.pageY);
        // keyb.style.left = Number(e.clientX + 275) + "px";
        keyb.style.left = Number(this.getBoundingClientRect().right + 10) + "px";
        // keybReset.style.display = "grid";
        keybReset.addEventListener("click", keyboardDeactivation);  
        for(var m = 0; m < keybKeys.length; m++)
        {
            keybKeys[m].addEventListener("onclick", virtualKeyboard(m, k));
            function virtualKeyboard(m, k)
            {   
                keybKeys[m].onclick = function()
                {
                    self.value += this.value;
                }                    
            }  
        }
    }
    function keyboardDeactivation()
    {

        keyb.setAttribute("class", "hidden");
        // keybReset.setAttribute("class", "hidden");
        keybReset.disabled = true;
        // keybActivate.setAttribute("class", "grid");
        keybActivate.disabled = false;
        for(var k=0; k < inputs.length; k++)
        {
            inputs[k].removeEventListener("click", keyboardActivation);
        }            
    }  
    function keyboardReactivation()
    {
        for(var k=0; k < inputs.length; k++)
        {
            inputs[k].addEventListener("click", keyboardActivation);
            // keybActivate.setAttribute("class", "hidden");
            keybActivate.disabled = true;
            keybReset.disabled = false;
        }
    }  
        // CHECKING ANSWERS

    var answerBad, itemAnswers, itemName, itemToCheck, formToCheck, myparagraph, resultWrapper;
    var correctAnswer = "";
    var correctNumber = 0;

    document.getElementById("button").onclick = function()
    {
        correctNumber = 0;
        for(var i = 1; i < questions.length; i++)
        {
            correctAnswer = ""
            keyboardDeactivation();
            itemAnswers = answers[i].split("|");
            itemName = "item" + i;
            formToCheck = document.getElementById("myExercice");
            itemToCheck = formToCheck.elements[itemName].value;
            // removing old result content if present in case of second, third etc. check button click.
            let spans = document.getElementById("par"+i).getElementsByClassName("check-answer");
            for (let m = 0; m < spans.length; m++)
            {
                spans[m].parentNode.removeChild(spans[m]);            
            }

            for (var k = 0; k < itemAnswers.length; k++)
            {
                console.log("itemToCheck JSON:", JSON.stringify(itemToCheck));
                console.log("answer JSON:", JSON.stringify(itemAnswers[k]));
                if (itemToCheck.replace(/[.!?]/g, "").trim() !== itemAnswers[k].replace(/[.!?]/g, "").trim())
                {            
                    answerBad = true;
                    console.log("answer is bad")
                }else
                {
                    answerBad = false;
                    console.log("answer is good")
                    break;
                }
            }

            if (answerBad)
            {            
                myparagraph = document.createElement("span");
                myparagraph.setAttribute("id", "answer"+i);
                myparagraph.setAttribute("style", "color:red;");
                myparagraph.setAttribute("class", "check-answer");
                for (var j = 0; j < itemAnswers.length; j++)
                {
                    if (j > 0){
                        correctAnswer = correctAnswer + " ou ";
                    }
                    correctAnswer = correctAnswer + "« " + itemAnswers[j] + " »";
                }
                console.log("correctAnswer ")
                console.log(correctAnswer)

                myparagraph.innerText = " - La réponse correcte : " + correctAnswer;
                document.getElementById("par"+i).appendChild(myparagraph);
            }else
            {
                myparagraph = document.createElement("span");
                myparagraph.setAttribute("id", "answer"+i);
                myparagraph.setAttribute("style", "color:green;");
                myparagraph.setAttribute("class", "check-answer");
                myparagraph.innerText = " - C'est correct, félicitations !";
                document.getElementById("par"+i).appendChild(myparagraph);
                correctNumber++;
            }
            resultWrapper = document.getElementById("result-wrapper");
            resultWrapper.innerText = "Ton résultat : " + correctNumber + " / " + Number(questions.length-1);
            resultWrapper.setAttribute("style", "font-size: larger; color: dark-blue; text-shadow: 0px 0px 3px white;" )
        }
    }  
}

var inputToFill;
var filledIn;

window.onkeydown = function()
{
    for(var i = 1; i < questions.length; i++)
    {
        filledIn = true;
        itemName = "item" + i;
        formToCheck = document.getElementById("myExercice");
        itemToCheck = formToCheck.elements[itemName].value;
        if (!itemToCheck)
        {
            filledIn = false;
            break;
        }
    }
    if (filledIn === true)
    {
        document.getElementById("button").disabled = false;
    }
}


function clearForm()
{
    for(var i = 1; i < questions.length; i++)
    {
        formToClear = document.getElementById("myExercice");
        formToClear.reset();
        // removing old result content if present in case of second, third etc. check button click.
        let spans = document.getElementById("par"+i).getElementsByClassName("check-answer");
        for (let m = 0; m < spans.length; m++)
        {
            spans[m].parentNode.removeChild(spans[m]);            
        }
        document.getElementById("result-wrapper").innerText = "";
    }
    
}