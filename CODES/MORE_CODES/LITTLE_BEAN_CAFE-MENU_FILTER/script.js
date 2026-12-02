function changeDetails() {
  alert("Welcome to Little Bean's Cafe's Digital Menu!");
  alert(
    "Here you can buy anything from Bean's Cafe, Digitally from your home.",
  );
  alert("To move forward Please enter your details asked in the following, ")

  var name = prompt("Enter Your Name");
  var age = prompt("Enter Your age");
  var country = prompt("Enter you Country")
  var MN = prompt("Enter Your Mobile-Number");
  var EA = prompt("Enter your Email address");

  document.getElementById("name").innerHTML = name;
  document.getElementById("age").innerHTML = age;
  document.getElementById("country").innerHTML = country;
  document.getElementById("MN").innerHTML = MN;
  document.getElementById("EA").innerHTML = EA;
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



