// bonnes réponses dans l'ordre des questions
var reponses = ["b", "c", "a", "b", "a", "b", "a", "b", "c", "a", "b", "b"];

function ajouterLigne(zone, texte, classe) {
  var p = document.createElement("p");
  p.textContent = texte;
  p.className = "ligne " + classe;
  zone.appendChild(p);
}

function corriger() {
  var zone = document.getElementById("resultat");
  var legendes = document.querySelectorAll("legend");
  var note = 0;
  zone.innerHTML = "";

  var titre = document.createElement("h3");
  zone.appendChild(titre);

  for (var i = 0; i < reponses.length; i++) {
    var num = i + 1;
    var choix = document.querySelector('input[name="q' + num + '"]:checked');
    var bonne = document.querySelector('input[name="q' + num + '"][value="' + reponses[i] + '"]');
    var question = legendes[i].textContent;
    var texteBonne = bonne.parentNode.textContent.trim();

    if (choix == null) {
      ajouterLigne(zone, question + " Pas de réponse. Bonne réponse : " + texteBonne, "faux");
    } else if (choix.value == reponses[i]) {
      note++;
      ajouterLigne(zone, question + " Correct : " + texteBonne, "juste");
    } else {
      var texteChoix = choix.parentNode.textContent.trim();
      ajouterLigne(zone, question + " Faux. Votre réponse : " + texteChoix + ". Bonne réponse : " + texteBonne, "faux");
    }
  }

  titre.textContent = "Votre note : " + note + " / " + reponses.length;
  zone.scrollIntoView({ behavior: "smooth" });
}

document.getElementById("btnValider").addEventListener("click", corriger);

document.getElementById("formQuizz").addEventListener("reset", function () {
  document.getElementById("resultat").innerHTML = "";
});
