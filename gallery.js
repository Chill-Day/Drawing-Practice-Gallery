function upDate(previewPic){
    console.log("image loaded");
    console.log("description:", previewPic.alt);
    var draw = document.getElementById("image");
    var link = previewPic.src ;
    draw.style.backgroundImage = "url('" + link + "')";
    draw.innerHTML = previewPic.alt;
}

function unDo(){
    console.log("image unloaded");
    var draw = document.getElementById("image");
    draw.style.backgroundImage = "url('')";
    draw.innerHTML = "Hover over an image below to display here.";
}

function addTabFocus() {
  console.log("addTabFocus triggered"); 
  var draw = document.querySelectorAll(".preview");

  for (var i = 0; i < draw.length; i++) {  
    draw[i].setAttribute("tabindex", "0");  
    console.log("tabindex added to image " + (i + 1));
  }
}
window.onload = addTabFocus;