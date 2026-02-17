import { afasArakFor, afasArakWhile,termekListaNevei } from "./fuggvenyek.js";
let uzenetElem = document.getElementById("uzenet");
let arLista = [1234, 2345, 3456, 4567];
const afa = 0.27;

let eredmeny = afasArakFor(arLista);
console.log(eredmeny);

let termekLista = ["alma","körte","banán","szőlő","eper","málna"];
termekListaNevei(termekLista,uzenetElem);