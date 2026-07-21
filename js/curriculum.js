/* =========================================================
   Fluentia · Currículo (datos)
   - 6 niveles (A1-C2) · 12 meses · 4 semanas/mes · 5 clases/semana
   - Mes 1 totalmente detallado. Resto estructurado con banco de
     vocabulario + gramática (app.js genera clases y exámenes).
   ========================================================= */
window.FLUENTIA = {};

/* ---------- Niveles ---------- */
FLUENTIA.levels = {
  A1: { code:"A1", name:"Principiante",        color:"a1", desc:"Palabras y frases básicas, presentarte y necesidades cotidianas." },
  A2: { code:"A2", name:"Básico",              color:"a2", desc:"Situaciones simples, información personal, entorno y compras." },
  B1: { code:"B1", name:"Intermedio",          color:"b1", desc:"Viajes, opiniones, planes y experiencias con cierta fluidez." },
  B2: { code:"B2", name:"Intermedio alto",     color:"b2", desc:"Argumentar, temas abstractos y textos complejos con soltura." },
  C1: { code:"C1", name:"Avanzado",            color:"c1", desc:"Uso flexible y eficaz en contextos sociales y profesionales." },
  C2: { code:"C2", name:"Maestría",            color:"c2", desc:"Comprensión total y expresión precisa, casi como nativo." }
};

/* ---------- Prueba de diagnóstico (ubicación de nivel) ---------- */
FLUENTIA.diagnostic = [
  { level:"A1", q:'Choose: "___ from Spain."',           options:["I am","I is","I are","I be"], answer:0 },
  { level:"A1", q:'Traduce: "Tengo dos hermanos."',      options:["I have two brothers","I has two brother","I am two brothers","I two brothers"], answer:0 },
  { level:"A2", q:'Past of "go":',                        options:["goed","went","gone","going"], answer:1 },
  { level:"A2", q:'"She ___ to work by bus every day."',  options:["go","goes","going","gone"], answer:1 },
  { level:"B1", q:'"If it rains, we ___ at home."',       options:["stay","will stay","stayed","staying"], answer:1 },
  { level:"B1", q:'Choose the phrasal verb: "Please ___ your shoes."',  options:["take off","take of","off take","take out off"], answer:0 },
  { level:"B2", q:'"By 2030, they ___ the bridge."',      options:["will build","will have built","build","have build"], answer:1 },
  { level:"B2", q:'Best synonym for "crucial":',          options:["optional","vital","tiny","boring"], answer:1 },
  { level:"C1", q:'"Rarely ___ such talent."',            options:["I have seen","have I seen","I seen","did I saw"], answer:1 },
  { level:"C2", q:'"Idiom: to ___ the ice" (romper el hielo)', options:["break","cut","melt","hit"], answer:0 }
];

/* ---------- Medallas ---------- */
FLUENTIA.badges = [
  { id:"first_class", emo:"🎓", name:"Primera clase",    desc:"Completa tu 1ª clase" },
  { id:"streak3",     emo:"🔥", name:"En racha",         desc:"3 días seguidos" },
  { id:"streak7",     emo:"⚡", name:"Imparable",        desc:"7 días seguidos" },
  { id:"week1",       emo:"📅", name:"Semana 1",         desc:"Termina una semana" },
  { id:"first_exam",  emo:"📝", name:"Examinado",        desc:"Aprueba tu 1er examen" },
  { id:"perfect",     emo:"💯", name:"Perfección",       desc:"100% en un examen" },
  { id:"xp100",       emo:"⭐", name:"100 XP",           desc:"Suma 100 puntos" },
  { id:"xp500",       emo:"🌟", name:"500 XP",           desc:"Suma 500 puntos" },
  { id:"month1",      emo:"🏆", name:"Mes completo",     desc:"Termina un mes" },
  { id:"vocab50",     emo:"📚", name:"Vocabulario",      desc:"Repasa 50 palabras" },
  { id:"levelup",     emo:"🚀", name:"Subes de nivel",   desc:"Avanza a A2" },
  { id:"talker",      emo:"🗣️", name:"Conversador",      desc:"Practica 5 diálogos" }
];

FLUENTIA.months = [];

/* =========================================================
   MES 1 · A1 · "Primeros pasos"  (CONTENIDO COMPLETO)
   ========================================================= */
FLUENTIA.months.push({
  id:1, level:"A1", stage:"Nivel A1 · Mes 1 de 2", name:"Primeros pasos",
  blurb:"Aprende a saludar, presentarte y dar tu información personal básica en inglés.",
  objectives:[
    "Saludar, despedirte y usar la cortesía básica (please, thank you).",
    "Usar el verbo to be (am/is/are) para presentarte.",
    "Contar del 0 al 20 y dar datos personales.",
    "Hablar de tu familia, tus rutinas y la hora."
  ],
  focus:[
    "Gramática: verbo to be, pronombres, this/that, have got, presente simple.",
    "Vocabulario: saludos, países, trabajos, familia, rutinas, números.",
    "Habilidades: speaking (presentarte), listening (saludos), writing (frases simples).",
    "Conversación: conocer a alguien, hablar de ti y tu día a día."
  ],
  vocabBank:[
    {en:"hello",ipa:"/həˈloʊ/",es:"hola"},{en:"name",ipa:"/neɪm/",es:"nombre"},
    {en:"country",ipa:"/ˈkʌntri/",es:"país"},{en:"family",ipa:"/ˈfæməli/",es:"familia"},
    {en:"work",ipa:"/wɜːrk/",es:"trabajo"},{en:"friend",ipa:"/frend/",es:"amigo/a"},
    {en:"student",ipa:"/ˈstuːdnt/",es:"estudiante"},{en:"morning",ipa:"/ˈmɔːrnɪŋ/",es:"mañana"},
    {en:"time",ipa:"/taɪm/",es:"hora/tiempo"},{en:"day",ipa:"/deɪ/",es:"día"}
  ],
  grammar:["verb to be (am/is/are)","subject pronouns","present simple","possessive adjectives"],
  weeks:[
    { n:1, title:"Saludos y presentaciones", days:[
      { title:"Saludos y el abecedario", goal:"Saludar, despedirte y deletrear tu nombre.",
        sections:[
          {kind:"theory", title:"Saludos (Greetings)", html:`<p>En inglés saludamos según el momento del día:</p>
            <ul><li><b>Good morning</b> — Buenos días (mañana)</li><li><b>Good afternoon</b> — Buenas tardes</li><li><b>Good evening</b> — Buenas noches (al llegar)</li></ul>
            <p>Informal: <b>Hi</b> / <b>Hey</b>. Para despedirte: <b>Goodbye</b>, <b>Bye</b>, <b>See you!</b></p>`},
          {kind:"vocab", title:"Vocabulario clave", items:[
            {en:"Hello",ipa:"/həˈloʊ/",es:"Hola"},{en:"Hi",ipa:"/haɪ/",es:"Hola (informal)"},
            {en:"Good morning",ipa:"/ɡʊd ˈmɔːrnɪŋ/",es:"Buenos días"},{en:"Goodbye",ipa:"/ɡʊdˈbaɪ/",es:"Adiós"},
            {en:"Please",ipa:"/pliːz/",es:"Por favor"},{en:"Thank you",ipa:"/ˈθæŋk juː/",es:"Gracias"},
            {en:"Sorry",ipa:"/ˈsɒri/",es:"Perdón"},{en:"Nice to meet you",ipa:"/naɪs tə miːt juː/",es:"Encantado/a"}]},
          {kind:"dialogue", title:"Conversación real", lines:[
            {who:"Ana", en:"Hello! Good morning.", es:"¡Hola! Buenos días."},
            {who:"Tom", en:"Good morning! How are you?", es:"¡Buenos días! ¿Cómo estás?"},
            {who:"Ana", en:"I'm fine, thank you. And you?", es:"Bien, gracias. ¿Y tú?"},
            {who:"Tom", en:"Great! Nice to meet you.", es:"¡Genial! Encantado."}]},
          {kind:"tip", text:"El abecedario en inglés se deletrea distinto. Practica tu nombre: 'My name is Ana — A-N-A'."}
        ],
        practice:[
          {type:"mcq", q:"¿Qué saludo usas por la mañana?", options:["Good evening","Good morning","Goodbye","Good night"], answer:1, explain:"'Good morning' = buenos días (mañana)."},
          {type:"translate", dir:"en", q:"Traduce al inglés: «Gracias»", answer:["thank you","thanks"], explain:"'Thank you' o 'thanks'."},
          {type:"fill", q:"Completa: «___ to meet you» (Encantado).", answer:"nice", hint:"n___", explain:"'Nice to meet you'."},
          {type:"match", q:"Empareja el saludo con su significado", pairs:[["Hi","Hola"],["Bye","Adiós"],["Please","Por favor"],["Sorry","Perdón"]]}
        ],
        review:["Hello / Hi","Thank you","Nice to meet you"]
      },
      { title:"Pronombres y el verbo to be", goal:"Usar I am, you are, he/she is correctamente.",
        sections:[
          {kind:"theory", title:"El verbo TO BE", html:`<p>El verbo <b>to be</b> (ser/estar) es el más importante:</p>
            <ul><li>I <b>am</b> (I'm)</li><li>You <b>are</b> (you're)</li><li>He / She / It <b>is</b> (he's)</li><li>We / You / They <b>are</b> (we're)</li></ul>
            <div class="example-box">I <b>am</b> a student. <em>Soy estudiante.</em></div>
            <div class="example-box">She <b>is</b> my friend. <em>Ella es mi amiga.</em></div>`},
          {kind:"vocab", title:"Pronombres", items:[
            {en:"I",ipa:"/aɪ/",es:"yo"},{en:"you",ipa:"/juː/",es:"tú/usted"},{en:"he",ipa:"/hiː/",es:"él"},
            {en:"she",ipa:"/ʃiː/",es:"ella"},{en:"it",ipa:"/ɪt/",es:"ello (cosa/animal)"},
            {en:"we",ipa:"/wiː/",es:"nosotros"},{en:"they",ipa:"/ðeɪ/",es:"ellos/ellas"}]}
        ],
        practice:[
          {type:"mcq", q:"«___ from Mexico.» (Yo soy de México)", options:["I is","I am","I are","I be"], answer:1, explain:"Con 'I' se usa 'am'."},
          {type:"mcq", q:"«She ___ a teacher.»", options:["am","are","is","be"], answer:2, explain:"He/She/It → is."},
          {type:"fill", q:"Completa: «We ___ friends.»", answer:"are", explain:"We/You/They → are."},
          {type:"translate", dir:"en", q:"Traduce: «Él es mi amigo.»", answer:["he is my friend","he's my friend"], explain:"He is my friend."}
        ],
        review:["I am / I'm","He is / She is","We are / They are"]
      },
      { title:"Presentarte", goal:"Decir tu nombre, edad y de dónde eres.",
        sections:[
          {kind:"theory", title:"Presentarte", html:`<p>Fórmulas para presentarte:</p>
            <ul><li><b>My name is...</b> — Me llamo...</li><li><b>I'm ... years old.</b> — Tengo ... años.</li><li><b>I'm from...</b> — Soy de...</li></ul>
            <div class="example-box">Hi! My name is Carlos. I'm 25 years old. I'm from Colombia. <em>¡Hola! Me llamo Carlos, tengo 25 años y soy de Colombia.</em></div>`},
          {kind:"dialogue", title:"Conociendo a alguien", lines:[
            {who:"Sam", en:"Hi, what's your name?", es:"Hola, ¿cómo te llamas?"},
            {who:"Lea", en:"My name is Lea. And you?", es:"Me llamo Lea. ¿Y tú?"},
            {who:"Sam", en:"I'm Sam. Where are you from?", es:"Soy Sam. ¿De dónde eres?"},
            {who:"Lea", en:"I'm from Italy.", es:"Soy de Italia."}]}
        ],
        practice:[
          {type:"fill", q:"Completa: «My ___ is Laura.»", answer:"name", explain:"My name is..."},
          {type:"mcq", q:"«___ are you from?»", options:["What","Where","Who","When"], answer:1, explain:"'Where' = dónde."},
          {type:"translate", dir:"en", q:"Traduce: «Tengo 30 años.»", answer:["i am 30 years old","i'm 30 years old"], explain:"I'm 30 years old."},
          {type:"order", q:"Ordena la frase", words:["I'm","from","Spain"], answer:"i'm from spain"}
        ],
        review:["My name is...","I'm from...","I'm ... years old"]
      },
      { title:"Números 0–20", goal:"Contar del 0 al 20 y dar tu edad y teléfono.",
        sections:[
          {kind:"vocab", title:"Números", items:[
            {en:"one",ipa:"/wʌn/",es:"1"},{en:"two",ipa:"/tuː/",es:"2"},{en:"three",ipa:"/θriː/",es:"3"},
            {en:"four",ipa:"/fɔːr/",es:"4"},{en:"five",ipa:"/faɪv/",es:"5"},{en:"ten",ipa:"/ten/",es:"10"},
            {en:"thirteen",ipa:"/ˌθɜːrˈtiːn/",es:"13"},{en:"twenty",ipa:"/ˈtwenti/",es:"20"}]},
          {kind:"theory", title:"Ojo con el 13-19", html:`<p>Del 13 al 19 terminan en <b>-teen</b>: thir<b>teen</b>, four<b>teen</b>, fif<b>teen</b>...</p>`}
        ],
        practice:[
          {type:"mcq", q:"¿Cómo se escribe 3?", options:["tree","three","tri","thre"], answer:1, explain:"three."},
          {type:"translate", dir:"en", q:"Traduce: «doce» (número)", answer:["twelve"], explain:"twelve = 12."},
          {type:"fill", q:"Completa la secuencia: eight, nine, ___", answer:"ten", explain:"ten = 10."},
          {type:"mcq", q:"«fifteen» es...", options:["5","50","15","55"], answer:2, explain:"fifteen = 15."}
        ],
        review:["one...ten","-teen (13-19)","twenty"]
      },
      { title:"Repaso de la semana 1", goal:"Combinar saludos, to be y presentarte en una mini charla.",
        sections:[
          {kind:"theory", title:"Todo junto", html:`<p>Junta lo aprendido: saludo + presentación + origen.</p>
            <div class="example-box">Good morning! My name is Eva. I'm from Peru. I'm a student. Nice to meet you! <em>¡Buenos días! Me llamo Eva, soy de Perú, soy estudiante. ¡Encantada!</em></div>`},
          {kind:"tip", text:"Repaso espaciado: vuelve a las palabras de los días 1-4 antes del examen del fin de semana."}
        ],
        practice:[
          {type:"mcq", q:"Orden correcto para presentarte:", options:["I'm from / My name / Hello","Hello / My name is / I'm from","Bye / I'm from / Hello","Please / I am"], answer:1, explain:"Saludo → nombre → origen."},
          {type:"order", q:"Ordena", words:["My","name","is","Eva"], answer:"my name is eva"},
          {type:"translate", dir:"en", q:"Traduce: «Encantado, soy de Perú.»", answer:["nice to meet you, i'm from peru","nice to meet you i'm from peru"], explain:"Nice to meet you, I'm from Peru."},
          {type:"fill", q:"Completa: «I ___ a student.»", answer:"am", explain:"I am."}
        ],
        review:["Saludos","to be","Presentarte"]
      }
    ]},
    { n:2, title:"Información personal", days:[
      { title:"Países y nacionalidades", goal:"Decir tu país y nacionalidad.",
        sections:[
          {kind:"vocab", title:"Países y nacionalidades", items:[
            {en:"Spain / Spanish",ipa:"/speɪn/",es:"España / español"},{en:"Mexico / Mexican",ipa:"/ˈmeksɪkoʊ/",es:"México / mexicano"},
            {en:"the USA / American",ipa:"/əˈmerɪkən/",es:"EE. UU. / estadounidense"},{en:"England / English",ipa:"/ˈɪŋɡlɪʃ/",es:"Inglaterra / inglés"},
            {en:"France / French",ipa:"/frentʃ/",es:"Francia / francés"},{en:"Brazil / Brazilian",ipa:"/brəˈzɪliən/",es:"Brasil / brasileño"}]},
          {kind:"theory", title:"País vs. nacionalidad", html:`<p>Usa <b>from + país</b> o el <b>adjetivo</b> de nacionalidad:</p>
            <div class="example-box">I'm from Spain. = I'm Spanish. <em>Soy de España. = Soy español.</em></div>`}
        ],
        practice:[
          {type:"mcq", q:"«I'm from France.» → nacionalidad:", options:["France","Frencher","French","Francian"], answer:2, explain:"French."},
          {type:"translate", dir:"en", q:"Traduce: «Soy mexicano.»", answer:["i am mexican","i'm mexican"], explain:"I'm Mexican."},
          {type:"match", q:"Empareja país y nacionalidad", pairs:[["Spain","Spanish"],["Brazil","Brazilian"],["England","English"]]},
          {type:"fill", q:"Completa: «She is from the ___.» (EE. UU.)", answer:"usa", explain:"the USA."}
        ],
        review:["from + país","adjetivo de nacionalidad"]
      },
      { title:"Preguntas con to be", goal:"Hacer y responder preguntas Yes/No con to be.",
        sections:[
          {kind:"theory", title:"Preguntas y respuestas cortas", html:`<p>Invertimos el verbo: <b>Are you...? / Is he...?</b></p>
            <ul><li>Are you a student? — <b>Yes, I am.</b> / <b>No, I'm not.</b></li><li>Is she from Chile? — <b>Yes, she is.</b> / <b>No, she isn't.</b></li></ul>`}
        ],
        practice:[
          {type:"mcq", q:"«___ you from Peru?»", options:["Am","Is","Are","Be"], answer:2, explain:"Con 'you' → Are."},
          {type:"mcq", q:"Respuesta corta: «Is he a doctor?» → «Yes, ___.»", options:["he is","he's","he are","is he"], answer:0, explain:"Yes, he is."},
          {type:"translate", dir:"en", q:"Traduce: «¿Eres estudiante?»", answer:["are you a student","are you a student?"], explain:"Are you a student?"},
          {type:"fill", q:"Completa: «No, I ___ not.»", answer:"am", explain:"No, I'm not."}
        ],
        review:["Are you...?","Yes, I am / No, I'm not"]
      },
      { title:"Trabajos y profesiones", goal:"Decir a qué te dedicas.",
        sections:[
          {kind:"vocab", title:"Profesiones", items:[
            {en:"teacher",ipa:"/ˈtiːtʃər/",es:"profesor/a"},{en:"doctor",ipa:"/ˈdɒktər/",es:"médico/a"},
            {en:"engineer",ipa:"/ˌendʒɪˈnɪr/",es:"ingeniero/a"},{en:"nurse",ipa:"/nɜːrs/",es:"enfermero/a"},
            {en:"waiter",ipa:"/ˈweɪtər/",es:"camarero"},{en:"driver",ipa:"/ˈdraɪvər/",es:"conductor"}]},
          {kind:"theory", title:"Decir tu trabajo", html:`<div class="example-box">I'm a teacher. / She's an engineer. <em>Usa a/an antes de la profesión.</em></div>`}
        ],
        practice:[
          {type:"mcq", q:"«I'm ___ engineer.»", options:["a","an","the","-"], answer:1, explain:"'an' antes de vocal (engineer)."},
          {type:"translate", dir:"en", q:"Traduce: «Ella es médica.»", answer:["she is a doctor","she's a doctor"], explain:"She's a doctor."},
          {type:"match", q:"Empareja", pairs:[["teacher","profesor"],["nurse","enfermero"],["driver","conductor"]]},
          {type:"fill", q:"Completa: «He is a ___.» (camarero)", answer:"waiter", explain:"waiter."}
        ],
        review:["a/an + profesión","teacher, doctor, engineer"]
      },
      { title:"This / that + objetos", goal:"Señalar objetos cercanos y lejanos.",
        sections:[
          {kind:"theory", title:"This/That/These/Those", html:`<ul><li><b>this</b> (esto, cerca) · <b>these</b> (estos)</li><li><b>that</b> (eso, lejos) · <b>those</b> (esos)</li></ul>
            <div class="example-box">This is a book. Those are pens. <em>Esto es un libro. Esos son bolígrafos.</em></div>`},
          {kind:"vocab", title:"Objetos", items:[
            {en:"book",ipa:"/bʊk/",es:"libro"},{en:"pen",ipa:"/pen/",es:"bolígrafo"},{en:"table",ipa:"/ˈteɪbl/",es:"mesa"},
            {en:"phone",ipa:"/foʊn/",es:"teléfono"},{en:"chair",ipa:"/tʃer/",es:"silla"},{en:"bag",ipa:"/bæɡ/",es:"bolsa/mochila"}]}
        ],
        practice:[
          {type:"mcq", q:"«___ is my phone.» (cerca, singular)", options:["This","These","Those","Them"], answer:0, explain:"this = cerca, singular."},
          {type:"mcq", q:"«___ are your books.» (lejos, plural)", options:["This","That","Those","These"], answer:2, explain:"those = lejos, plural."},
          {type:"translate", dir:"en", q:"Traduce: «Esto es una silla.»", answer:["this is a chair"], explain:"This is a chair."},
          {type:"fill", q:"Completa: «___ is a table.» (esto)", answer:"this", explain:"This."}
        ],
        review:["this/these","that/those","objetos comunes"]
      },
      { title:"Repaso · conociendo a alguien", goal:"Sostener una conversación de presentación completa.",
        sections:[
          {kind:"dialogue", title:"Diálogo completo", lines:[
            {who:"Mia", en:"Hi! Are you a new student?", es:"¡Hola! ¿Eres estudiante nuevo?"},
            {who:"Leo", en:"Yes, I am. My name is Leo.", es:"Sí. Me llamo Leo."},
            {who:"Mia", en:"Nice to meet you, Leo. Where are you from?", es:"Encantada, Leo. ¿De dónde eres?"},
            {who:"Leo", en:"I'm from Argentina. And you?", es:"Soy de Argentina. ¿Y tú?"},
            {who:"Mia", en:"I'm Spanish. I'm a nurse.", es:"Soy española. Soy enfermera."}]}
        ],
        practice:[
          {type:"mcq", q:"«Where are you from?» pregunta por...", options:["tu trabajo","tu edad","tu país","tu nombre"], answer:2, explain:"Where from = país/origen."},
          {type:"translate", dir:"en", q:"Traduce: «Sí, soy estudiante.»", answer:["yes, i am a student","yes i am a student","yes, i'm a student"], explain:"Yes, I'm a student."},
          {type:"order", q:"Ordena", words:["Are","you","a","teacher"], answer:"are you a teacher"},
          {type:"fill", q:"Completa: «I'm ___ nurse.»", answer:"a", explain:"a nurse."}
        ],
        review:["Preguntas to be","Nacionalidades","Profesiones"]
      }
    ]},
    { n:3, title:"Familia y posesiones", days:[
      { title:"La familia", goal:"Nombrar a los miembros de tu familia.",
        sections:[
          {kind:"vocab", title:"Familia", items:[
            {en:"mother / mom",ipa:"/ˈmʌðər/",es:"madre / mamá"},{en:"father / dad",ipa:"/ˈfɑːðər/",es:"padre / papá"},
            {en:"brother",ipa:"/ˈbrʌðər/",es:"hermano"},{en:"sister",ipa:"/ˈsɪstər/",es:"hermana"},
            {en:"son",ipa:"/sʌn/",es:"hijo"},{en:"daughter",ipa:"/ˈdɔːtər/",es:"hija"},
            {en:"parents",ipa:"/ˈperənts/",es:"padres"},{en:"children",ipa:"/ˈtʃɪldrən/",es:"hijos/niños"}]}
        ],
        practice:[
          {type:"mcq", q:"«daughter» significa...", options:["hijo","hija","hermana","madre"], answer:1, explain:"daughter = hija."},
          {type:"translate", dir:"en", q:"Traduce: «mi hermano»", answer:["my brother"], explain:"my brother."},
          {type:"match", q:"Empareja", pairs:[["mother","madre"],["father","padre"],["son","hijo"]]},
          {type:"fill", q:"Completa: «My ___ are nice.» (padres)", answer:"parents", explain:"parents."}
        ],
        review:["mother/father","brother/sister","parents/children"]
      },
      { title:"Adjetivos posesivos", goal:"Usar my, your, his, her, our, their.",
        sections:[
          {kind:"theory", title:"Posesivos", html:`<ul><li>I → <b>my</b></li><li>you → <b>your</b></li><li>he → <b>his</b></li><li>she → <b>her</b></li><li>we → <b>our</b></li><li>they → <b>their</b></li></ul>
            <div class="example-box">This is <b>her</b> book. That is <b>their</b> house. <em>Este es su libro (de ella). Esa es su casa (de ellos).</em></div>`}
        ],
        practice:[
          {type:"mcq", q:"«She loves ___ dog.» (de ella)", options:["his","her","their","your"], answer:1, explain:"she → her."},
          {type:"mcq", q:"«We like ___ teacher.» (nuestro)", options:["our","their","your","my"], answer:0, explain:"we → our."},
          {type:"translate", dir:"en", q:"Traduce: «su coche» (de él)", answer:["his car"], explain:"his car."},
          {type:"fill", q:"Completa: «This is ___ house.» (de ellos)", answer:"their", explain:"their."}
        ],
        review:["my/your/his/her","our/their"]
      },
      { title:"Have got / has got", goal:"Expresar posesión: lo que tienes.",
        sections:[
          {kind:"theory", title:"Have / Has got", html:`<ul><li>I/You/We/They <b>have got</b></li><li>He/She/It <b>has got</b></li></ul>
            <div class="example-box">I have got two sisters. She has got a car. <em>Tengo dos hermanas. Ella tiene un coche.</em></div>
            <p>Negativo: haven't got / hasn't got. Pregunta: Have you got...?</p>`}
        ],
        practice:[
          {type:"mcq", q:"«She ___ got a dog.»", options:["have","has","haves","is"], answer:1, explain:"She/He/It → has got."},
          {type:"translate", dir:"en", q:"Traduce: «Tengo un hermano.»", answer:["i have got a brother","i've got a brother","i have a brother"], explain:"I have got a brother."},
          {type:"fill", q:"Completa: «They ___ got two cars.»", answer:"have", explain:"They → have got."},
          {type:"mcq", q:"«___ you got a phone?»", options:["Has","Have","Do","Are"], answer:1, explain:"Have you got...?"}
        ],
        review:["have got / has got","haven't / hasn't got"]
      },
      { title:"Plurales y a/an/some", goal:"Formar plurales y usar artículos.",
        sections:[
          {kind:"theory", title:"Plurales", html:`<p>Añade <b>-s</b>: book → books. Si acaba en -s, -sh, -ch, -x añade <b>-es</b>: box → boxes. Irregulares: child → <b>children</b>, man → <b>men</b>.</p>
            <p><b>a/an</b> = un/una (singular). <b>some</b> = algunos/as (plural o incontable).</p>`}
        ],
        practice:[
          {type:"mcq", q:"Plural de «box»:", options:["boxs","boxes","boxies","box"], answer:1, explain:"box → boxes."},
          {type:"mcq", q:"Plural de «child»:", options:["childs","childes","children","childrens"], answer:2, explain:"child → children."},
          {type:"fill", q:"Completa: «I have ___ apples.» (algunas)", answer:"some", explain:"some apples."},
          {type:"translate", dir:"en", q:"Traduce: «tres libros»", answer:["three books"], explain:"three books."}
        ],
        review:["plural -s / -es","irregulares","a/an/some"]
      },
      { title:"Repaso · describe tu familia", goal:"Describir tu familia en 3–4 frases.",
        sections:[
          {kind:"theory", title:"Modelo", html:`<div class="example-box">I have got a small family. My mother is a teacher and my father is a driver. I have got one sister. Her name is Sara. <em>Tengo una familia pequeña...</em></div>`}
        ],
        practice:[
          {type:"order", q:"Ordena", words:["I","have","got","two","brothers"], answer:"i have got two brothers"},
          {type:"translate", dir:"en", q:"Traduce: «Mi madre es profesora.»", answer:["my mother is a teacher","my mom is a teacher"], explain:"My mother is a teacher."},
          {type:"mcq", q:"«___ name is Sara.» (de ella)", options:["His","Her","Their","Your"], answer:1, explain:"her name."},
          {type:"fill", q:"Completa: «I have got one ___.» (hermana)", answer:"sister", explain:"sister."}
        ],
        review:["familia","posesivos","have got"]
      }
    ]},
    { n:4, title:"Rutinas y presente simple", days:[
      { title:"Presente simple (afirmativo)", goal:"Hablar de acciones habituales.",
        sections:[
          {kind:"theory", title:"Present simple", html:`<p>Para rutinas usamos el presente simple. Con <b>he/she/it</b> añade <b>-s</b>:</p>
            <ul><li>I work / You work / We work</li><li>He work<b>s</b> / She stud<b>ies</b></li></ul>
            <div class="example-box">I get up at 7. She works in a hospital. <em>Me levanto a las 7. Ella trabaja en un hospital.</em></div>`},
          {kind:"vocab", title:"Rutinas", items:[
            {en:"get up",ipa:"/ɡet ʌp/",es:"levantarse"},{en:"eat",ipa:"/iːt/",es:"comer"},
            {en:"work",ipa:"/wɜːrk/",es:"trabajar"},{en:"study",ipa:"/ˈstʌdi/",es:"estudiar"},
            {en:"sleep",ipa:"/sliːp/",es:"dormir"},{en:"go home",ipa:"/ɡoʊ hoʊm/",es:"ir a casa"}]}
        ],
        practice:[
          {type:"mcq", q:"«He ___ in a bank.»", options:["work","works","working","is work"], answer:1, explain:"He/She/It → verbo + s."},
          {type:"mcq", q:"«She ___ English.» (estudiar)", options:["studys","studyes","studies","study"], answer:2, explain:"study → studies."},
          {type:"translate", dir:"en", q:"Traduce: «Como a las 2.»", answer:["i eat at 2","i eat at two"], explain:"I eat at 2."},
          {type:"fill", q:"Completa: «They ___ at 8 pm.» (dormir)", answer:"sleep", explain:"they sleep."}
        ],
        review:["he/she/it + s","study → studies","rutinas"]
      },
      { title:"Días y la hora", goal:"Decir los días de la semana y la hora.",
        sections:[
          {kind:"vocab", title:"Días de la semana", items:[
            {en:"Monday",ipa:"/ˈmʌndeɪ/",es:"lunes"},{en:"Tuesday",ipa:"/ˈtuːzdeɪ/",es:"martes"},
            {en:"Wednesday",ipa:"/ˈwenzdeɪ/",es:"miércoles"},{en:"Friday",ipa:"/ˈfraɪdeɪ/",es:"viernes"},
            {en:"Saturday",ipa:"/ˈsætərdeɪ/",es:"sábado"},{en:"Sunday",ipa:"/ˈsʌndeɪ/",es:"domingo"}]},
          {kind:"theory", title:"La hora", html:`<div class="example-box">What time is it? — It's seven o'clock. It's half past eight. <em>¿Qué hora es? — Las 7 en punto. Las 8 y media.</em></div>`}
        ],
        practice:[
          {type:"mcq", q:"«Wednesday» es...", options:["martes","miércoles","jueves","lunes"], answer:1, explain:"Wednesday = miércoles."},
          {type:"translate", dir:"en", q:"Traduce: «los lunes»", answer:["on mondays","mondays"], explain:"on Mondays."},
          {type:"fill", q:"Completa: «It's seven ___.» (en punto)", answer:"o'clock", explain:"o'clock."},
          {type:"match", q:"Empareja", pairs:[["Friday","viernes"],["Sunday","domingo"],["Monday","lunes"]]}
        ],
        review:["días de la semana","What time is it?","o'clock / half past"]
      },
      { title:"Adverbios de frecuencia", goal:"Decir con qué frecuencia haces algo.",
        sections:[
          {kind:"theory", title:"Frequency", html:`<p>always (100%) → usually → often → sometimes → never (0%). Van <b>antes del verbo</b>:</p>
            <div class="example-box">I <b>always</b> drink coffee. She <b>never</b> smokes. <em>Siempre tomo café. Ella nunca fuma.</em></div>`},
          {kind:"vocab", title:"Adverbios", items:[
            {en:"always",ipa:"/ˈɔːlweɪz/",es:"siempre"},{en:"usually",ipa:"/ˈjuːʒuəli/",es:"normalmente"},
            {en:"often",ipa:"/ˈɒfn/",es:"a menudo"},{en:"sometimes",ipa:"/ˈsʌmtaɪmz/",es:"a veces"},
            {en:"never",ipa:"/ˈnevər/",es:"nunca"}]}
        ],
        practice:[
          {type:"mcq", q:"«always» significa...", options:["nunca","a veces","siempre","a menudo"], answer:2, explain:"always = siempre."},
          {type:"mcq", q:"Posición correcta:", options:["I drink always coffee","Always I drink coffee","I always drink coffee","I drink coffee always"], answer:2, explain:"Antes del verbo principal."},
          {type:"translate", dir:"en", q:"Traduce: «Ella nunca come carne.»", answer:["she never eats meat"], explain:"She never eats meat."},
          {type:"fill", q:"Completa: «I ___ get up at 6.» (a veces)", answer:"sometimes", explain:"sometimes."}
        ],
        review:["always→never","posición: antes del verbo"]
      },
      { title:"Negativo y preguntas (do/does)", goal:"Formar negativos y preguntas en presente simple.",
        sections:[
          {kind:"theory", title:"do / does", html:`<p>Negativo: <b>don't</b> (I/you/we/they) · <b>doesn't</b> (he/she/it). Pregunta: <b>Do</b> you...? <b>Does</b> she...?</p>
            <div class="example-box">I don't like tea. Does he work here? — Yes, he does. <em>No me gusta el té. ¿Trabaja él aquí? — Sí.</em></div>`}
        ],
        practice:[
          {type:"mcq", q:"«She ___ eat meat.» (negativo)", options:["don't","doesn't","not","isn't"], answer:1, explain:"He/She/It → doesn't."},
          {type:"mcq", q:"«___ you like coffee?»", options:["Does","Do","Are","Is"], answer:1, explain:"Do you...?"},
          {type:"translate", dir:"en", q:"Traduce: «No trabajo los domingos.»", answer:["i don't work on sundays","i do not work on sundays"], explain:"I don't work on Sundays."},
          {type:"fill", q:"Completa: «___ he speak English?»", answer:"does", explain:"Does he...?"}
        ],
        review:["don't / doesn't","Do / Does ...?"]
      },
      { title:"Repaso del mes · gran conversación", goal:"Contar tu rutina diaria completa.",
        sections:[
          {kind:"theory", title:"Tu día", html:`<div class="example-box">I usually get up at 7 o'clock. I work in an office from Monday to Friday. I sometimes eat lunch with my friends. In the evening I study English. I never sleep late. <em>Normalmente me levanto a las 7...</em></div>`},
          {kind:"tip", text:"¡Felicidades! Terminaste el Mes 1. Haz el examen mensual para consolidar y ganar tu medalla 🏆."}
        ],
        practice:[
          {type:"order", q:"Ordena", words:["I","usually","get","up","early"], answer:"i usually get up early"},
          {type:"translate", dir:"en", q:"Traduce: «Trabajo de lunes a viernes.»", answer:["i work from monday to friday"], explain:"I work from Monday to Friday."},
          {type:"mcq", q:"«She ___ study on Sundays.» (negativo)", options:["don't","doesn't","isn't","not"], answer:1, explain:"doesn't study."},
          {type:"fill", q:"Completa: «I ___ sleep late.» (nunca)", answer:"never", explain:"never."}
        ],
        review:["presente simple","rutinas","adverbios de frecuencia"]
      }
    ]}
  ]
});


/* =========================================================
   MESES 2–12 · estructura + banco de vocabulario/gramática
   (app.js genera clases interactivas y exámenes a partir de esto)
   ========================================================= */
(function(){
  function w(n,title,days){ return {n:n,title:title,days:days.map(function(d){return {title:d[0],goal:d[1]};})}; }

  var more = [
  { id:2, level:"A1", stage:"Nivel A1 · Mes 2 de 2", name:"Mundo cotidiano",
    blurb:"Habla de lugares, comida, habilidades y lo que estás haciendo ahora.",
    objectives:["Describir tu ciudad y lugares con there is/are.","Pedir comida y hablar de gustos.","Expresar habilidad con can/can't.","Usar el presente continuo para el 'ahora'."],
    focus:["Gramática: there is/are, can, present continuous, preposiciones de lugar.","Vocabulario: ciudad, comida, hobbies, ropa.","Habilidades: reading de menús, listening de indicaciones.","Conversación: en un restaurante, pidiendo indicaciones."],
    grammar:["there is / there are","can / can't (ability)","present continuous","prepositions of place"],
    vocabBank:[{en:"city",ipa:"/ˈsɪti/",es:"ciudad"},{en:"restaurant",ipa:"/ˈrestrɒnt/",es:"restaurante"},{en:"food",ipa:"/fuːd/",es:"comida"},{en:"water",ipa:"/ˈwɔːtər/",es:"agua"},{en:"bread",ipa:"/bred/",es:"pan"},{en:"shop",ipa:"/ʃɒp/",es:"tienda"},{en:"street",ipa:"/striːt/",es:"calle"},{en:"can swim",ipa:"/kæn swɪm/",es:"saber nadar"},{en:"expensive",ipa:"/ɪkˈspensɪv/",es:"caro"},{en:"cheap",ipa:"/tʃiːp/",es:"barato"},{en:"near",ipa:"/nɪr/",es:"cerca"},{en:"between",ipa:"/bɪˈtwiːn/",es:"entre"}],
    weeks:[
      w(1,"Mi ciudad",[["Lugares de la ciudad","Nombrar tiendas, parques y edificios."],["There is / There are","Describir qué hay en un lugar."],["Preposiciones de lugar","Decir dónde están las cosas (in, on, near)."],["Pedir indicaciones","Preguntar y entender cómo llegar."],["Repaso: describe tu barrio","Describir tu zona en varias frases."]]),
      w(2,"Comida y restaurante",[["Comidas y bebidas","Vocabulario de comida básica."],["I'd like... (pedir)","Pedir comida con cortesía."],["Contables e incontables","some/any, a lot of."],["En el restaurante","Diálogo para pedir la cuenta."],["Repaso: tu comida favorita","Describir tus gustos."]]),
      w(3,"Habilidades (can)",[["Can / can't","Expresar lo que sabes hacer."],["Hobbies y deportes","Vocabulario de tiempo libre."],["Preguntas con can","Can you...? Yes, I can."],["Adverbios: well / fast","Cómo haces las cosas."],["Repaso: tus habilidades","Hablar de lo que sabes hacer."]]),
      w(4,"Ahora mismo (present continuous)",[["Present continuous","-ing para acciones en curso."],["Ropa y colores","Describir qué llevas puesto."],["Simple vs. continuous","Diferencia entre rutina y ahora."],["Describir una foto","Decir qué está pasando."],["Repaso del mes","Gran repaso A1 + conversación."]])
    ]},

  { id:3, level:"A2", stage:"Nivel A2 · Mes 1 de 2", name:"Pasado y experiencias",
    blurb:"Cuenta historias del pasado con verbos regulares e irregulares.",
    objectives:["Usar el pasado simple (was/were y verbos).","Dominar 20 verbos irregulares clave.","Narrar una historia o anécdota.","Hablar de vacaciones y eventos pasados."],
    focus:["Gramática: past simple (regular/irregular), was/were, time expressions.","Vocabulario: viajes, eventos, adjetivos de opinión.","Verbos irregulares: go/went, see/saw, have/had...","Conversación: contar qué hiciste el fin de semana."],
    grammar:["past simple was/were","past simple regular -ed","irregular verbs","time expressions (yesterday, last...)"],
    vocabBank:[{en:"yesterday",ipa:"/ˈjestərdeɪ/",es:"ayer"},{en:"went",ipa:"/went/",es:"fui/fue (go)"},{en:"saw",ipa:"/sɔː/",es:"vi (see)"},{en:"had",ipa:"/hæd/",es:"tuve (have)"},{en:"trip",ipa:"/trɪp/",es:"viaje"},{en:"holiday",ipa:"/ˈhɒlədeɪ/",es:"vacaciones"},{en:"bought",ipa:"/bɔːt/",es:"compré (buy)"},{en:"met",ipa:"/met/",es:"conocí (meet)"},{en:"last week",ipa:"/læst wiːk/",es:"la semana pasada"},{en:"ago",ipa:"/əˈɡoʊ/",es:"hace (tiempo)"},{en:"beach",ipa:"/biːtʃ/",es:"playa"},{en:"tired",ipa:"/ˈtaɪərd/",es:"cansado"}],
    weeks:[
      w(1,"Was / Were",[["Past of to be","was/were afirmativo."],["Negativo y preguntas","wasn't / were you...?"],["Fechas y años","Decir cuándo pasó algo."],["Adjetivos de opinión","great, boring, amazing."],["Repaso: ¿dónde estabas?","Hablar de dónde estuviste."]]),
      w(2,"Pasado regular (-ed)",[["Verbos regulares -ed","Formar y pronunciar -ed."],["Expresiones de tiempo","yesterday, last, ago."],["Negativo con didn't","No hice algo."],["Preguntas con did","Did you...?"],["Repaso: tu fin de semana","Contar el finde."]]),
      w(3,"Verbos irregulares I",[["go/went, see/saw","Primeros irregulares."],["have/had, do/did","Más irregulares clave."],["get/got, make/made","Irregulares frecuentes."],["Mini-historia","Narrar con irregulares."],["Repaso irregulares","Práctica intensiva."]]),
      w(4,"Contar experiencias",[["Viajes y vacaciones","Vocabulario de viajes."],["Conectores: then, after","Ordenar una historia."],["Escribir una anécdota","Writing: un día especial."],["Diálogo del pasado","Preguntar por el finde de alguien."],["Repaso del mes","Examen y conversación."]])
    ]},

  { id:4, level:"A2", stage:"Nivel A2 · Mes 2 de 2", name:"Planes y comparaciones",
    blurb:"Habla del futuro, compara cosas y usa verbos frasales comunes.",
    objectives:["Expresar planes con going to y will.","Comparar con comparativos y superlativos.","Usar 15 phrasal verbs cotidianos.","Hacer sugerencias y predicciones."],
    focus:["Gramática: be going to, will, comparatives/superlatives.","Verbos frasales: get up, turn on, look for, give up...","Vocabulario: tecnología, planes, adjetivos.","Conversación: hacer planes con un amigo."],
    grammar:["be going to (plans)","will (predictions)","comparatives -er / more","superlatives the -est"],
    vocabBank:[{en:"tomorrow",ipa:"/təˈmɒroʊ/",es:"mañana"},{en:"plan",ipa:"/plæn/",es:"plan"},{en:"bigger",ipa:"/ˈbɪɡər/",es:"más grande"},{en:"the best",ipa:"/ðə best/",es:"el mejor"},{en:"turn on",ipa:"/tɜːrn ɒn/",es:"encender"},{en:"look for",ipa:"/lʊk fɔːr/",es:"buscar"},{en:"give up",ipa:"/ɡɪv ʌp/",es:"rendirse"},{en:"pick up",ipa:"/pɪk ʌp/",es:"recoger"},{en:"cheaper",ipa:"/ˈtʃiːpər/",es:"más barato"},{en:"faster",ipa:"/ˈfæstər/",es:"más rápido"},{en:"maybe",ipa:"/ˈmeɪbi/",es:"quizás"},{en:"expensive",ipa:"/ɪkˈspensɪv/",es:"caro"}],
    weeks:[
      w(1,"Going to",[["Be going to","Planes e intenciones."],["Negativo y preguntas","Aren't going to...?"],["Expresiones de futuro","next week, tonight."],["Hacer planes","Diálogo de planes."],["Repaso: tus planes","Hablar de tu fin de semana."]]),
      w(2,"Will",[["Will (predicciones)","Predecir el futuro."],["Decisiones espontáneas","I'll help you."],["will vs going to","Cuándo usar cada uno."],["Ofrecimientos y promesas","Shall I...?"],["Repaso futuro","Práctica combinada."]]),
      w(3,"Comparativos y superlativos",[["Comparativos","-er / more than."],["Superlativos","the -est / the most."],["as...as","Igualdad."],["Comparar productos","Diálogo de compras."],["Repaso comparaciones","Práctica."]]),
      w(4,"Phrasal verbs",[["Phrasal verbs de rutina","get up, wake up."],["Phrasal verbs de tecnología","turn on/off."],["Separables vs inseparables","look for, pick up."],["Historia con phrasal verbs","Reading."],["Repaso del mes","Examen A2 final."]])
    ]},

  { id:5, level:"B1", stage:"Nivel B1 · Mes 1 de 2", name:"Fluidez cotidiana",
    blurb:"Conecta pasado y presente, y habla de condiciones reales.",
    objectives:["Usar el present perfect (have + participio).","Diferenciar since / for / already / yet.","Formar el condicional cero y primero.","Hablar de experiencias de vida."],
    focus:["Gramática: present perfect, since/for, first conditional.","Vocabulario: salud, trabajo, logros.","Conversación: entrevista de trabajo, experiencias.","Reading: artículos cortos de opinión."],
    grammar:["present perfect","since / for / yet / already","zero conditional","first conditional"],
    vocabBank:[{en:"already",ipa:"/ɔːlˈredi/",es:"ya"},{en:"yet",ipa:"/jet/",es:"todavía"},{en:"experience",ipa:"/ɪkˈspɪriəns/",es:"experiencia"},{en:"achieve",ipa:"/əˈtʃiːv/",es:"lograr"},{en:"since",ipa:"/sɪns/",es:"desde"},{en:"abroad",ipa:"/əˈbrɔːd/",es:"en el extranjero"},{en:"health",ipa:"/helθ/",es:"salud"},{en:"interview",ipa:"/ˈɪntərvjuː/",es:"entrevista"},{en:"improve",ipa:"/ɪmˈpruːv/",es:"mejorar"},{en:"recently",ipa:"/ˈriːsntli/",es:"recientemente"},{en:"unless",ipa:"/ənˈles/",es:"a menos que"},{en:"if",ipa:"/ɪf/",es:"si"}],
    weeks:[
      w(1,"Present perfect",[["have/has + participle","Formar el present perfect."],["Participios comunes","been, gone, done, seen."],["Experiencias de vida","Have you ever...?"],["ever / never","Preguntar experiencias."],["Repaso","Práctica de experiencias."]]),
      w(2,"since / for / yet / already",[["since vs for","Duración vs punto."],["already / just","Acciones recientes."],["yet (negativo/pregunta)","Todavía no."],["present perfect vs past","Diferencia clave."],["Repaso","Combinado."]]),
      w(3,"Condicional cero",[["Zero conditional","Verdades generales."],["if vs when","Matices."],["Instrucciones condicionales","Reading."],["Salud y hábitos","Vocabulario."],["Repaso","Práctica."]]),
      w(4,"Primer condicional",[["First conditional","Situaciones reales futuras."],["unless","A menos que."],["Predicciones con if","Práctica."],["Entrevista de trabajo","Diálogo B1."],["Repaso del mes","Examen B1."]])
    ]},

  { id:6, level:"B1", stage:"Nivel B1 · Mes 2 de 2", name:"Narrar y opinar",
    blurb:"Describe el pasado con detalle, opina y reporta lo que otros dicen.",
    objectives:["Usar past continuous y used to.","Formar oraciones de relativo.","Introducir el estilo indirecto (reported speech).","Dar y justificar opiniones."],
    focus:["Gramática: past continuous, used to, relative clauses, reported speech.","Vocabulario: medios, sociedad, adjetivos de personalidad.","Conversación: debatir y opinar con respeto.","Writing: una reseña o una opinión."],
    grammar:["past continuous","used to","relative clauses (who/which/that)","reported speech (intro)"],
    vocabBank:[{en:"while",ipa:"/waɪl/",es:"mientras"},{en:"used to",ipa:"/ˈjuːst tə/",es:"solía"},{en:"opinion",ipa:"/əˈpɪnjən/",es:"opinión"},{en:"agree",ipa:"/əˈɡriː/",es:"estar de acuerdo"},{en:"which",ipa:"/wɪtʃ/",es:"que/el cual"},{en:"news",ipa:"/njuːz/",es:"noticias"},{en:"honest",ipa:"/ˈɒnɪst/",es:"honesto"},{en:"reliable",ipa:"/rɪˈlaɪəbl/",es:"fiable"},{en:"reported",ipa:"/rɪˈpɔːrtɪd/",es:"reportado"},{en:"suddenly",ipa:"/ˈsʌdnli/",es:"de repente"},{en:"however",ipa:"/haʊˈevər/",es:"sin embargo"},{en:"whom",ipa:"/huːm/",es:"a quien"}],
    weeks:[
      w(1,"Past continuous",[["was/were + -ing","Acción en progreso pasada."],["while / when","Interrumpir acciones."],["Narrar una escena","Reading."],["Adjetivos de personalidad","Vocabulario."],["Repaso","Práctica."]]),
      w(2,"used to",[["used to","Hábitos del pasado."],["used to vs past simple","Diferencia."],["Cómo era tu infancia","Speaking."],["Cambios en la vida","Vocabulario."],["Repaso","Práctica."]]),
      w(3,"Oraciones de relativo",[["who / which / that","Relativos básicos."],["where / whose","Más relativos."],["Definir personas y cosas","Práctica."],["Descripciones detalladas","Writing."],["Repaso","Práctica."]]),
      w(4,"Reported speech (intro)",[["say / tell","Reportar."],["Cambios de tiempo","present→past."],["Reportar preguntas","ask if/whether."],["Opinar y debatir","Diálogo."],["Repaso del mes","Examen B1 final."]])
    ]},

  { id:7, level:"B2", stage:"Nivel B2 · Mes 1 de 2", name:"Argumentar con soltura",
    blurb:"Domina la voz pasiva, los condicionales avanzados y la deducción.",
    objectives:["Usar la voz pasiva en varios tiempos.","Formar 2º y 3º condicional.","Expresar deducción con modales (must/can't/might).","Argumentar a favor y en contra."],
    focus:["Gramática: passive voice, second/third conditional, modals of deduction.","Vocabulario: ciencia, economía, medio ambiente.","Conversación: debate estructurado.","Writing: ensayo de opinión (for/against)."],
    grammar:["passive voice","second conditional","third conditional","modals of deduction"],
    vocabBank:[{en:"issue",ipa:"/ˈɪʃuː/",es:"asunto/problema"},{en:"impact",ipa:"/ˈɪmpækt/",es:"impacto"},{en:"unless",ipa:"/ənˈles/",es:"a menos que"},{en:"would",ipa:"/wʊd/",es:"(condicional)"},{en:"might",ipa:"/maɪt/",es:"podría"},{en:"claim",ipa:"/kleɪm/",es:"afirmar"},{en:"evidence",ipa:"/ˈevɪdəns/",es:"evidencia"},{en:"environment",ipa:"/ɪnˈvaɪrənmənt/",es:"medio ambiente"},{en:"benefit",ipa:"/ˈbenɪfɪt/",es:"beneficio"},{en:"drawback",ipa:"/ˈdrɔːbæk/",es:"inconveniente"},{en:"therefore",ipa:"/ˈðerfɔːr/",es:"por lo tanto"},{en:"despite",ipa:"/dɪˈspaɪt/",es:"a pesar de"}],
    weeks:[
      w(1,"Voz pasiva",[["Present/past passive","is done / was done."],["Perfect passive","has been done."],["Agente con by","Quién hace la acción."],["Noticias en pasiva","Reading."],["Repaso","Práctica."]]),
      w(2,"Segundo condicional",[["Second conditional","Hipótesis irreales presentes."],["I wish (intro)","Deseos."],["would / could","Matices."],["Consejos con If I were you","Speaking."],["Repaso","Práctica."]]),
      w(3,"Tercer condicional",[["Third conditional","Pasado irreal."],["Arrepentimientos","should have."],["Mixed conditionals","Combinar."],["Analizar decisiones","Speaking."],["Repaso","Práctica."]]),
      w(4,"Modales de deducción",[["must / can't","Deducción segura."],["might / could","Posibilidad."],["Deducción del pasado","must have done."],["Debate estructurado","for/against."],["Repaso del mes","Examen B2."]])
    ]},

  { id:8, level:"B2", stage:"Nivel B2 · Mes 2 de 2", name:"Matices y precisión",
    blurb:"Reporta con precisión, expresa deseos y conecta ideas con estilo.",
    objectives:["Dominar el reported speech completo.","Usar wish / if only con distintos tiempos.","Manejar phrasal verbs avanzados y colocaciones.","Conectar ideas con linkers formales."],
    focus:["Gramática: reported speech, wish, causative have, linking words.","Vocabulario: trabajo, tecnología, colocaciones.","Conversación: reuniones y negociación.","Writing: informe o correo formal."],
    grammar:["reported speech (full)","wish / if only","causative (have something done)","linking words"],
    vocabBank:[{en:"claim",ipa:"/kleɪm/",es:"afirmar"},{en:"admit",ipa:"/ədˈmɪt/",es:"admitir"},{en:"deny",ipa:"/dɪˈnaɪ/",es:"negar"},{en:"suggest",ipa:"/səˈdʒest/",es:"sugerir"},{en:"whereas",ipa:"/werˈæz/",es:"mientras que"},{en:"furthermore",ipa:"/ˈfɜːrðərmɔːr/",es:"además"},{en:"deadline",ipa:"/ˈdedlaɪn/",es:"fecha límite"},{en:"carry out",ipa:"/ˈkæri aʊt/",es:"llevar a cabo"},{en:"point out",ipa:"/pɔɪnt aʊt/",es:"señalar"},{en:"if only",ipa:"/ɪf ˈoʊnli/",es:"ojalá"},{en:"nevertheless",ipa:"/ˌnevərðəˈles/",es:"no obstante"},{en:"take over",ipa:"/teɪk ˈoʊvər/",es:"hacerse cargo"}],
    weeks:[
      w(1,"Reported speech completo",[["Statements","Reportar afirmaciones."],["Questions & commands","Reportar preguntas y órdenes."],["Reporting verbs","admit, suggest, deny."],["Backshift avanzado","Cambios de tiempo."],["Repaso","Práctica."]]),
      w(2,"wish / if only",[["wish + past","Deseos presentes."],["wish + past perfect","Arrepentimientos."],["wish + would","Quejas."],["if only","Énfasis."],["Repaso","Práctica."]]),
      w(3,"Causative & phrasal verbs",[["have something done","Causativo."],["Phrasal verbs de trabajo","carry out, take over."],["Colocaciones","make/do/take."],["Correo formal","Writing."],["Repaso","Práctica."]]),
      w(4,"Conectores formales",[["Linking words","however, whereas."],["Adición y contraste","furthermore, nevertheless."],["Causa y consecuencia","Práctica."],["Reunión de trabajo","Diálogo."],["Repaso del mes","Examen B2 final."]])
    ]},

  { id:9, level:"C1", stage:"Nivel C1 · Mes 1 de 2", name:"Precisión avanzada",
    blurb:"Estructuras enfáticas, inversión y un vocabulario más rico y natural.",
    objectives:["Usar la inversión para dar énfasis.","Formar cleft sentences (It is... / What...).","Ampliar colocaciones y matices léxicos.","Estructurar discurso complejo con cohesión."],
    focus:["Gramática: inversion, cleft sentences, advanced connectors.","Vocabulario: colocaciones, matices, palabras académicas.","Conversación: presentaciones profesionales.","Reading: textos densos y análisis."],
    grammar:["inversion (never/rarely...)","cleft sentences","advanced connectors","nuanced collocations"],
    vocabBank:[{en:"rarely",ipa:"/ˈrerli/",es:"rara vez"},{en:"hardly",ipa:"/ˈhɑːrdli/",es:"apenas"},{en:"emphasis",ipa:"/ˈemfəsɪs/",es:"énfasis"},{en:"whereby",ipa:"/werˈbaɪ/",es:"por lo cual"},{en:"insight",ipa:"/ˈɪnsaɪt/",es:"perspicacia"},{en:"nuance",ipa:"/ˈnuːɑːns/",es:"matiz"},{en:"compelling",ipa:"/kəmˈpelɪŋ/",es:"convincente"},{en:"undermine",ipa:"/ˌʌndərˈmaɪn/",es:"socavar"},{en:"albeit",ipa:"/ɔːlˈbiːɪt/",es:"aunque"},{en:"notwithstanding",ipa:"/ˌnɒtwɪθˈstændɪŋ/",es:"a pesar de"},{en:"cutting-edge",ipa:"/ˈkʌtɪŋ edʒ/",es:"de vanguardia"},{en:"thorough",ipa:"/ˈθʌrə/",es:"exhaustivo"}],
    weeks:[
      w(1,"Inversión",[["Negative inversion","Never have I..."],["Conditional inversion","Had I known..."],["Only/So/Such","Énfasis."],["Estilo formal","Reading."],["Repaso","Práctica."]]),
      w(2,"Cleft sentences",[["It is... that","Enfatizar."],["What... is","Estructura enfática."],["The reason why","Matices."],["Reformular ideas","Speaking."],["Repaso","Práctica."]]),
      w(3,"Colocaciones avanzadas",[["Colocaciones frecuentes","strong/heavy/deep."],["Matices de sinónimos","Precisión léxica."],["Academic word list","Vocabulario académico."],["Parafrasear","Writing."],["Repaso","Práctica."]]),
      w(4,"Discurso cohesionado",[["Connectors avanzados","albeit, whereby."],["Hedging","Suavizar afirmaciones."],["Presentación profesional","Speaking."],["Análisis de texto","Reading."],["Repaso del mes","Examen C1."]])
    ]},

  { id:10, level:"C1", stage:"Nivel C1 · Mes 2 de 2", name:"Registro y estilo",
    blurb:"Cambia de registro con naturalidad y maneja modismos con soltura.",
    objectives:["Alternar entre registro formal e informal.","Comprender y usar modismos comunes.","Suavizar y matizar opiniones (hedging).","Escribir con estilo y tono adecuados."],
    focus:["Gramática: subtle modals, mixed structures, discourse markers.","Vocabulario: idioms, expresiones idiomáticas, tono.","Conversación: situaciones sociales y profesionales.","Writing: artículo de opinión pulido."],
    grammar:["register shift","idioms","hedging language","discourse markers"],
    vocabBank:[{en:"break the ice",ipa:"/breɪk ðə aɪs/",es:"romper el hielo"},{en:"hit the roof",ipa:"/hɪt ðə ruːf/",es:"enfurecerse"},{en:"tone",ipa:"/toʊn/",es:"tono"},{en:"blunt",ipa:"/blʌnt/",es:"directo/brusco"},{en:"tactful",ipa:"/ˈtæktfl/",es:"diplomático"},{en:"come across",ipa:"/kʌm əˈkrɔːs/",es:"dar la impresión"},{en:"arguably",ipa:"/ˈɑːrɡjuəbli/",es:"posiblemente"},{en:"presumably",ipa:"/prɪˈzuːməbli/",es:"presumiblemente"},{en:"get the hang of",ipa:"/ɡet ðə hæŋ əv/",es:"cogerle el truco"},{en:"loophole",ipa:"/ˈluːphoʊl/",es:"vacío legal"},{en:"scrutiny",ipa:"/ˈskruːtəni/",es:"escrutinio"},{en:"candid",ipa:"/ˈkændɪd/",es:"franco"}],
    weeks:[
      w(1,"Registro formal/informal",[["Formal vs informal","Elegir el registro."],["Softening language","Ser diplomático."],["Emails: tono","Writing."],["Small talk","Speaking."],["Repaso","Práctica."]]),
      w(2,"Modismos",[["Idioms comunes","break the ice..."],["Idioms de emoción","Práctica."],["Idioms de trabajo","Contexto."],["Usar idioms al hablar","Speaking."],["Repaso","Práctica."]]),
      w(3,"Hedging",[["Hedging language","arguably, presumably."],["Matizar acuerdo","Práctica."],["Opiniones cautas","Speaking."],["Reading crítico","Análisis."],["Repaso","Práctica."]]),
      w(4,"Estilo escrito",[["Discourse markers","Cohesión."],["Estructura de artículo","Writing."],["Revisar y pulir","Edición."],["Debate avanzado","Speaking."],["Repaso del mes","Examen C1 final."]])
    ]},

  { id:11, level:"C2", stage:"Nivel C2 · Mes 1 de 2", name:"Maestría",
    blurb:"Domina matices sutiles, expresiones idiomáticas y gramática de alto nivel.",
    objectives:["Usar estructuras gramaticales sutiles con precisión.","Comprender humor, ironía y matices culturales.","Manejar un léxico amplio y idiomático.","Producir discurso preciso y espontáneo."],
    focus:["Gramática: subtle nuances, ellipsis, emphatic structures.","Vocabulario: idioms avanzados, connotación, colocación.","Conversación: matices, humor, ironía.","Reading: literatura y textos especializados."],
    grammar:["ellipsis & substitution","emphatic structures","subtle tense nuances","advanced idioms"],
    vocabBank:[{en:"albeit",ipa:"/ɔːlˈbiːɪt/",es:"aunque"},{en:"quintessential",ipa:"/ˌkwɪntɪˈsenʃl/",es:"por excelencia"},{en:"nuanced",ipa:"/ˈnuːɑːnst/",es:"matizado"},{en:"connotation",ipa:"/ˌkɒnəˈteɪʃn/",es:"connotación"},{en:"understatement",ipa:"/ˌʌndərˈsteɪtmənt/",es:"eufemismo/atenuación"},{en:"irony",ipa:"/ˈaɪrəni/",es:"ironía"},{en:"eloquent",ipa:"/ˈeləkwənt/",es:"elocuente"},{en:"succinct",ipa:"/səkˈsɪŋkt/",es:"conciso"},{en:"ubiquitous",ipa:"/juːˈbɪkwɪtəs/",es:"omnipresente"},{en:"paradigm",ipa:"/ˈpærədaɪm/",es:"paradigma"},{en:"nuance",ipa:"/ˈnuːɑːns/",es:"matiz"},{en:"caveat",ipa:"/ˈkæviæt/",es:"salvedad"}],
    weeks:[
      w(1,"Gramática sutil",[["Ellipsis","Omitir sin perder sentido."],["Substitution","one, so, do so."],["Emphatic do","I do believe..."],["Fronting","Reordenar énfasis."],["Repaso","Práctica."]]),
      w(2,"Matiz y connotación",[["Connotation","Positivo/negativo."],["Understatement","Atenuar."],["Sinónimos precisos","Elección léxica."],["Reading literario","Análisis."],["Repaso","Práctica."]]),
      w(3,"Humor e ironía",[["Irony & sarcasm","Detectar tono."],["Wordplay","Juegos de palabras."],["Cultural references","Contexto."],["Comedia y matices","Listening."],["Repaso","Práctica."]]),
      w(4,"Idioms avanzados",[["Idioms opacos","Significado no literal."],["Idioms de negocios","Contexto profesional."],["Proverbios","Sabiduría popular."],["Discurso espontáneo","Speaking."],["Repaso del mes","Examen C2."]])
    ]},

  { id:12, level:"C2", stage:"Nivel C2 · Mes 2 de 2", name:"Como un nativo",
    blurb:"Pulido final: inglés académico, profesional y totalmente natural.",
    objectives:["Producir textos académicos y profesionales impecables.","Adaptar el discurso a cualquier audiencia.","Dominar la fluidez y la espontaneidad total.","Completar un proyecto final de maestría."],
    focus:["Gramática: mastery review, stylistic choices.","Vocabulario: academic & professional, precisión total.","Conversación: negociación, presentaciones de alto nivel.","Writing: ensayo académico / propuesta profesional."],
    grammar:["stylistic mastery","academic register","professional register","mastery review"],
    vocabBank:[{en:"comprehensive",ipa:"/ˌkɒmprɪˈhensɪv/",es:"exhaustivo"},{en:"leverage",ipa:"/ˈlevərɪdʒ/",es:"aprovechar"},{en:"paramount",ipa:"/ˈpærəmaʊnt/",es:"primordial"},{en:"discern",ipa:"/dɪˈsɜːrn/",es:"discernir"},{en:"advocate",ipa:"/ˈædvəkeɪt/",es:"abogar por"},{en:"substantiate",ipa:"/səbˈstænʃieɪt/",es:"fundamentar"},{en:"pragmatic",ipa:"/præɡˈmætɪk/",es:"pragmático"},{en:"coherent",ipa:"/koʊˈhɪrənt/",es:"coherente"},{en:"articulate",ipa:"/ɑːrˈtɪkjələt/",es:"articulado"},{en:"holistic",ipa:"/hoʊˈlɪstɪk/",es:"holístico"},{en:"robust",ipa:"/roʊˈbʌst/",es:"robusto"},{en:"seamless",ipa:"/ˈsiːmləs/",es:"sin fisuras"}],
    weeks:[
      w(1,"Inglés académico",[["Registro académico","Objetividad."],["Citar y argumentar","Estructura."],["Ensayo académico","Writing."],["Reading especializado","Análisis."],["Repaso","Práctica."]]),
      w(2,"Inglés profesional",[["Presentaciones","Persuadir."],["Negociación","Lenguaje diplomático."],["Propuesta profesional","Writing."],["Networking","Speaking."],["Repaso","Práctica."]]),
      w(3,"Fluidez total",[["Espontaneidad","Pensar en inglés."],["Adaptar audiencia","Registro flexible."],["Debate de alto nivel","Speaking."],["Comprensión total","Listening."],["Repaso","Práctica."]]),
      w(4,"Proyecto de maestría",[["Planificar proyecto","Definir tema."],["Investigar y escribir","Producir."],["Presentar","Speaking final."],["Autoevaluación","Reflexión."],["Repaso final","Examen C2 · ¡Graduación!"]])
    ]}
  ];

  more.forEach(function(m){ FLUENTIA.months.push(m); });
})();
