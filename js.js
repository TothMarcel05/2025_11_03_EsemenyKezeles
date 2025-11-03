var szam = 0;
element.addEventListener("click", hello);
function hello() {
    szam += 1;
  document.getElementById("bekezdes").innerHTML = "Szia! Kattintottál a gombra.";
  document.getElementById("bekezdes2").innerHTML = szam;
}

function szinvaltas() {
  var element = document.getElementById("hatter");
  element.classList.toggle("hatterszin");
} 

object.addEventListener("keydown", search);
function search()
{
    document.getElementById("bekezdes3").innerHTML = search1;
}


function kereso(event) {
if (event.key === 'Enter') {
    document.getElementById('bekezdes3').innerHTML = document.getElementById('search').value;
}

else if (event.key === 'Escape') {
    document.getElementById('bekezdes3').innerHTML = '';
}
}