let currentPage = 1;
const totalPages = 6;

function goToPage(pageNumber, event) {
  if (event) {
    event.preventDefault(); // Stops the browser from jumping to #page1..#page6
  }

  if (pageNumber < 1 || pageNumber > totalPages) return;

  currentPage = pageNumber;

  for (let i = 1; i <= totalPages; i++) {
    const section = document.getElementById("page" + i);
    const navLink = document.querySelector(
      '.pagination a[href="#page' + i + '"]',
    );
    const navItem = navLink ? navLink.parentElement : null;

    if (section) {
      section.style.display = i === currentPage ? "block" : "none";
    }

    if (navItem) {
      navItem.classList.toggle("active", i === currentPage);
    }
  }

  const prevItem = document.getElementById("PP")?.parentElement;
  const nextItem = document.getElementById("NP")?.parentElement;

  if (prevItem) {
    prevItem.classList.toggle("disabled", currentPage === 1);
  }
  if (nextItem) {
    nextItem.classList.toggle("disabled", currentPage === totalPages);
  }
}

function PP(event) {
  if (currentPage > 1) {
    goToPage(currentPage - 1, event);
  }
}

function NP(event) {
  if (currentPage < totalPages) {
    goToPage(currentPage + 1, event);
  }
}

// Attach click handlers to Page 1 through Page 6 links
document.addEventListener("DOMContentLoaded", () => {
  for (let i = 1; i <= totalPages; i++) {
    const navLink = document.querySelector(
      '.pagination a[href="#page' + i + '"]',
    );
    if (navLink) {
      navLink.addEventListener("click", (e) => goToPage(i, e));
    }
  }

  goToPage(1);
});
