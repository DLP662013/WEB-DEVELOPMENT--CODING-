function changeDetails() {
  alert("Welcome to Little Bean's Cafe's Digital Menu!");
  alert(
    "Here you can buy anything from Bean's Cafe, Digitally from your home.",
  );
}

function changePage(pageId) {
  const page = document.querySelectorAll('.page');
  page.forEach((page) => {
    page.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');

  const pages = document.querySelectorAll('.Page');
  pages.forEach((page) => {
    page.classList.remove('active');
  });
}

function changepage(pageId) {
  const pages = document.querySelectorAll('.Page');
  pages.forEach((page) => {
    page.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
  document.getElementsByClassName("button").style.backgroundColor = "white";
  document.getElementsByClassName("nav-link").style.backgroundColor = "transparent";
}



