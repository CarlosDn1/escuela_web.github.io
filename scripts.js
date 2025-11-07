var slideIndex = 1;

var diplomados = [
  {
    titulo: 'JJUICIOS ORALES EN MATERIA PENAL',
    portada: "img6.jpg",
    imagen_info: "info.jpg",
  },
  {
    titulo: 'Criminologia',
    portada: "img9.jpg",
    imagen_info: "info.jpg",
  },
  {
    titulo: 'ELABORACION DE CONTRATOS',
    portada: "img18.jpg",
    imagen_info: "info.jpg",
  },
  {
    titulo: 'CUMPLIMIENTO DE OBLIGACIONES Y CONTABILIDAD BASICA',
    portada: "img19.jpg",
    imagen_info: "info.jpg",
  },
  {
    titulo: 'DERECHO PROCESAL LABORAL',
    portada: "img5.jpg",
    imagen_info: "info.jpg",
  },
  {
    titulo: 'JUCIOS ORALES EN MATERIA CIVIL',
    portada: "img20.jpg",
    imagen_info: "info.jpg",
  },
  {
    titulo: 'JUICIOS ORALES EN MATERIA FAMILIAR',
    portada: "img21.jpg",
    imagen_info: "info.jpg",
  }
]

var carousel = document.getElementById('carousel');
var modal = document.getElementById('modal');
var modal_text = document.getElementById('modal_text');

for(let d in diplomados){
  carousel.innerHTML += `
  <div class="card" id="c1" style="background: url(img/${diplomados[d].portada}) no-repeat center center/cover;">
    <div class="text" onclick="showImage('${diplomados[d].imagen_info.toString()}')" download="img/${diplomados[d].portada}">
      <br>
      <h3> ${diplomados[d].titulo} </h3>
    </div>
  </div>
  `;
}

function showImage(img_string){
  modal.style.display = 'block';
  modal_text.innerHTML = `
      <a href="img/info/${img_string}" download="img/info/${img_string}">
      <img src="img/info/${img_string}"/>
      </a>
  `;
}

function closeModal(){
  modal.style.display = 'none';
}




showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    var i;
    var slides = document.getElementsByClassName("mySlides");
    var dots = document.getElementsByClassName("dot");
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active";
}

var slideIndex = 0;
showSlides();

function showSlides() {
    var i;
    var slides = document.getElementsByClassName("mySlides");
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1 }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 40000);
}

//nav
let heightSize = window.innerHeight;
let resize = (parseInt(heightSize) * 80) / 100;
let navbar = document.getElementById("navbar");
let header = document.getElementById("header");

window.onscroll = function() {
  //obtener scroll de coordnada y
  var y = window.scrollY;
  //resize de 60%
  var headerPX = header.scrollHeight;
  var headerPXResize = (headerPX * 60) / 100;

  //cambiar css al nav dependiendo la posicion de la coordenada Y y el resize del header.
  if(y >= headerPXResize){
    navbar.setAttribute("style", "background-color:#314528; border-bottom: 8px solid #866d13;");
  }else{
    navbar.setAttribute("style", "background-color:transparent; border:none;");
  }
};


// abrir menu hamburguesa
let burguer = document.getElementById('burguer');
let menuBurguer = document.getElementById('menuBurguer');
let fondoTransparente = document.getElementById('bodyTransparent');

function openMenu(){
  menuBurguer.setAttribute("style", "right: 0%;");
  fondoTransparente.setAttribute("style", "display: block;");
  navbar.setAttribute("style", "left: -100%;");
}

function closeMenu(){
  menuBurguer.setAttribute("style", "right: -60%;");
  fondoTransparente.setAttribute("style", "display: none;");
  navbar.setAttribute("style", "left: auto;");
  var scroll = window.scrollY;
  let headerSize = header.clientHeight;
  let headerResize = (parseInt(headerSize) * 70) / 100;
  if(headerResize < scroll){
    navbar.setAttribute("style", "background-color:#314528; border-bottom: 8px solid #866d13;");
  }

}


//menu desplegable de cuatrimestres

function openInfo(numberCard){

  let infoCuatrimestre = document.getElementById('desplegarInfoCuatrimestre'+numberCard);
  let contador = i;

  for(var i = 1; i <= 9; i++){
    let infoCuatrimestre = document.getElementById('desplegarInfoCuatrimestre'+[i]);
    infoCuatrimestre.setAttribute("style", "margin-top: 0px; height: 0px;");

    if(i == numberCard){
      infoCuatrimestre.setAttribute("style", "margin-top: 20px; height: 150px;");

    }
  }
}

//cargar contenido
window.onload = function(){
  var spiner = document.getElementById('spiner');

  spiner.setAttribute("style", "visibility: hidden");
}


// Slider OwlCarousel
$(".carousel").owlCarousel({
  loop: true,
  margin: 20,
  autoplay: true,
  autoplayTimeout: 3000,
  autoplayHoverPause: true,
  nav: true,
  navText: ["<i class='fas fa-chevron-left'></i>", "<i class='fas fa-chevron-right'></i>"],
  responsive: {
    0: {
      items: 1,
    },
    700: {
      items: 2,
    },
    1000: {
      items: 3,
    },
    1400: {
      items: 4,
    }
  }
});
