let uzenetElem = document.getElementById("uzenet"); //típusa htmlDom elem
console.log(typeof uzenetElem);
uzenetElem.innerHTML = "<h1>Hurrá havazik!</h1>";

/*let,cont,var - ezzel deklaráljuk a változókat, nincsenek típusok,hatókört jelölnek ki */

const afa = 0.27;

let a = 2; //Number
let b = "3"; //String

let osszeg = Number(a) + Number(b);

console.log(osszeg);
let hanyados = a / b;
console.log(hanyados);

let fizetekEAfat = false;
let ar = 1234;
/*ha fizetek áfát, akkor az áfás árat irja ki,ha nem fizetek, akkor afatlan árat */

if (fizetekEAfat) {
  console.log(ar + ar * afa);
} else {
  console.log(ar);
}
/*összehasonlitó operátor ===, mert az a típust is ellenőrzi */

if (2 == "2") {
  console.log(true);
} else {
  console.log(false);
}

export function afasArakWhile(arLista) {
  let index = 0;
  while (index < arLista.length) {
    console.log(arLista[index] + arLista[index] * afa);

    index++;
  }
}

export function afasArakFor(arLista) {
  let afasArLista = [];
  for (let index = 0; index < arLista.length; index++) {
    afasArLista.push(arLista[index] + arLista[index] * afa);
  }
  return afasArLista;
}

export function termekListaNevei(termekLista,szuloElem){
    let tartalom = "<ul>";
    let index =0;
    while(index < termekLista.length){
        tartalom +="<li>"+ termekLista[index]+ "</li>"
        index++;
    }
    tartalom+="</ul>";
    console.log(tartalom)
    szuloElem.innerHTML =tartalom;
}
