window.MISSIONS = {
 en: {
  ui: { title: "Practice scenarios", intro: "Short stories where you make a choice and see what happens. Nothing is graded. You can change your answer.", more: "More scenarios are coming.", done: "✓ Done", start: "Start", next: "Next", back: "Back", of: "of", read: "🔊 Read it to me", best: "This works best.", risky: "This could go wrong.", pickFirst: "Pick an answer to see what happens.", finishT: "You finished this scenario.", finishB: "You can replay this scenario any time and choose a mission to do with your household.", again: "Play again", all: "All scenarios", home: "Home", did: "Things we did", didNote: "These checkboxes are only for you. Nothing is sent anywhere.", doIt: "Do it at home", finish: "Finish", mins: "About 3 minutes" },
  ms: [
   { id: "backup", t: "Discussed our backup plan" },
   { id: "checkin", t: "Practiced our check-in plan" },
   { id: "meeting", t: "Picked two meeting places" },
   { id: "numbers", t: "Wrote 4 phone numbers on paper" },
   { id: "flash", t: "Put a flashlight and shoes by the bed" },
   { id: "neighbor", t: "Talked with a neighbor about the plan" },
   { id: "water", t: "Counted our water" },
   { id: "dlbackup", t: "Downloaded a backup" }
  ],
  days: (n, w) => "You practiced on " + n + " different day" + (n === 1 ? "" : "s") + ". This week: " + w + ".",
  list: [{
   id: "msg", icon: "💬", title: "The Message Didn't Go Through", sub: "A family can't reach each other.",
   steps: [
    { type: "scene", text: ["Dana is at work. Sam (13) is at school. Grandpa Lee is at home.", "There is an emergency in town."], message: "I’m OK. Where is everyone?", status: "Sent · No replies" },
    { type: "choice", q: "Which plan could this family follow?", opts: [
      { t: "Everyone waits for a text from Dana.", r: "Sam's phone is off at school. Grandpa Lee does not check texts. Two people know nothing, and Dana is still waiting.", good: false },
      { t: "Everyone uses the plan the family made before: one out-of-town contact each person can reach, and a meeting place if they cannot reach each other.", r: "Each person reaches the same contact and shares where they are. This works because the plan was made before the emergency, and the number is written on paper.", good: true },
      { t: "Everyone keeps calling Dana until she answers.", r: "Calling again and again may not get through. It also uses up Dana's battery.", good: false } ] },
    { type: "choice", q: "One detail changes. After school, Sam went to a friend's house. What would you change?", opts: [
      { t: "Nothing. The plan still works.", r: "Not quite. Sam cannot get to the usual meeting place. He needs another way to reach the family.", good: false },
      { t: "Add a backup meeting place near school or the friend's home. Make sure Sam knows the contact's number by heart or on paper.", r: "Sam cannot get to the usual meeting place, but he can still call the contact from any phone if he knows the number. A backup meeting place helps too.", good: true } ] },
    { type: "action", q: "Choose an at-home mission", acts: [
      { id: "numbers", title: "Make a paper contact card" },
      { id: "meeting", title: "Pick two meeting places" },
      { id: "backup", title: "Discuss a backup way to check in", detail: "Talk with your household about how you’ll check in if your usual way of reaching one another fails. Agree on a backup and make sure everyone knows it." }
    ] }
   ]
  }]
 },
 es: {
  ui: { title: "Escenarios de práctica", intro: "Historias cortas donde usted escoge y ve qué pasa. Nada se califica. Puede cambiar su respuesta.", more: "Pronto habrá más escenarios.", done: "✓ Hecho", start: "Empezar", next: "Siguiente", back: "Atrás", of: "de", read: "🔊 Léamelo", best: "Esto funciona mejor.", risky: "Esto podría salir mal.", pickFirst: "Escoja una respuesta para ver qué pasa.", finishT: "Terminó este escenario.", finishB: "Puede repetir este escenario cuando quiera y elegir una misión para hacer con su hogar.", again: "Jugar otra vez", all: "Todos los escenarios", home: "Inicio", did: "Lo que hemos hecho", didNote: "Estas casillas son solo para usted. No se envía nada a ningún lado.", doIt: "Hágalo en casa", finish: "Terminar", mins: "Unos 3 minutos" },
  ms: [
   { id: "backup", t: "Hablamos de nuestro plan de respaldo" },
   { id: "checkin", t: "Practicamos nuestro plan para avisarnos" },
   { id: "meeting", t: "Escogimos dos lugares de reunión" },
   { id: "numbers", t: "Escribimos 4 números de teléfono en papel" },
   { id: "flash", t: "Pusimos una linterna y zapatos junto a la cama" },
   { id: "neighbor", t: "Hablamos del plan con un vecino" },
   { id: "water", t: "Contamos nuestra agua" },
   { id: "dlbackup", t: "Descargamos un respaldo" }
  ],
  days: (n, w) => "Practicó en " + n + (n === 1 ? " día distinto" : " días distintos") + ". Esta semana: " + w + ".",
  list: [{
   id: "msg", icon: "💬", title: "El mensaje no llegó", sub: "Una familia no puede comunicarse.",
   steps: [
    { type: "scene", text: ["Dana está en el trabajo. Sam (13 años) está en la escuela. El abuelo Lee está en casa.", "Hay una emergencia en la ciudad."], message: "Estoy bien. ¿Dónde están todos?", status: "Enviado · Sin respuestas" },
    { type: "choice", q: "¿Qué plan podría seguir esta familia?", opts: [
      { t: "Todos esperan un texto de Dana.", r: "El teléfono de Sam está apagado en la escuela. El abuelo Lee no revisa los textos. Dos personas no saben nada y Dana sigue esperando.", good: false },
      { t: "Todos usan el plan que hizo la familia antes: un contacto fuera de la ciudad al que cada persona pueda llamar, y un lugar de reunión si no pueden comunicarse.", r: "Cada persona se comunica con el mismo contacto y dice dónde está. Funciona porque el plan se hizo antes de la emergencia y el número está escrito en papel.", good: true },
      { t: "Todos siguen llamando a Dana hasta que conteste.", r: "Llamar una y otra vez puede no conectar. También gasta la batería de Dana.", good: false } ] },
    { type: "choice", q: "Cambia un detalle. Después de la escuela, Sam fue a la casa de un amigo. ¿Qué cambiaría?", opts: [
      { t: "Nada. El plan sigue funcionando.", r: "No exactamente. Sam no puede llegar al lugar de reunión de siempre. Necesita otra forma de comunicarse con la familia.", good: false },
      { t: "Agregar un lugar de reunión de respaldo cerca de la escuela o de la casa del amigo. Asegurarse de que Sam sepa el número del contacto de memoria o en papel.", r: "Sam no puede llegar al lugar de reunión de siempre, pero puede llamar al contacto desde cualquier teléfono si sabe el número. Un lugar de reunión de respaldo también ayuda.", good: true } ] },
    { type: "action", q: "Elija una misión para hacer en casa", acts: [
      { id: "numbers", title: "Haga una tarjeta de contactos en papel" },
      { id: "meeting", title: "Elija dos lugares de reunión" },
      { id: "backup", title: "Acuerden otra forma de avisarse", detail: "Hablen sobre cómo se avisarán si falla su forma habitual de comunicarse. Acuerden una alternativa y asegúrense de que todos la conozcan." }
    ] }
   ]
  }]
 }
};
