var sections = document.querySelectorAll("main section");
var indicator = document.getElementById("indicator");

function updateIndicator() {
  var current = sections[0];
  for (var i = 0; i < sections.length; i++) {
    if (sections[i].getBoundingClientRect().top <= 150) {
      current = sections[i];
    }
  }
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 5) {
    current = sections[sections.length - 1];
  }
  var heading = current.querySelector("h2") || current.querySelector("h1");
  indicator.textContent = "Now viewing: " + heading.textContent;
}

window.addEventListener("scroll", updateIndicator);
updateIndicator();
var toggle = document.getElementById("menu-toggle");
var menu = document.getElementById("menu");

if (toggle && menu) {
  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
}
if ("IntersectionObserver" in window) {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll("main > section").forEach(function (s) {
    s.classList.add("reveal");
    observer.observe(s);
  });
}

/* Back to top button */
var topBtn = document.createElement("button");
topBtn.id = "back-to-top";
topBtn.textContent = "\u2191";
topBtn.setAttribute("aria-label", "Back to top");
document.body.appendChild(topBtn);
topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
window.addEventListener("scroll", function () {
  topBtn.classList.toggle("visible", window.scrollY > 400);
});

/* Highlight the page you are on in the menu */
var here = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("#menu a").forEach(function (a) {
  if (a.getAttribute("href") === here) { a.classList.add("current"); }
});
var facts = [
  "Rice fields need water channels and dikes (small walls) to hold water in place.",
  "Farmers often start work early in the morning to avoid the hottest part of the day.",
  "The Philippines is hit by many typhoons each year, and a season of work can be lost in a few days.",
  "Farmers pay for seeds, fertilizer, fuel, and labor before they know what price they will get at harvest.",
  "Selling directly to buyers means fewer middlemen, so farmers keep more of what you pay.",
  "Crops need attention nearly every day, including weekends and holidays."
];
var factBtn = document.getElementById("fact-btn");
var factText = document.getElementById("fact-text");
if (factBtn && factText) {
  var lastFact = -1;
  factBtn.addEventListener("click", function () {
    var n;
    do { n = Math.floor(Math.random() * facts.length); } while (n === lastFact);
    lastFact = n;
    factText.textContent = facts[n];
  });
}
document.addEventListener("click", function (e) {
  if (menu && toggle && menu.classList.contains("open") &&
      !menu.contains(e.target) && !toggle.contains(e.target)) {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && menu && menu.classList.contains("open")) {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});
document.querySelectorAll("article").forEach(function (card) {
  var list = card.querySelector("ul");
  if (!list) { return; }
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "card-toggle";
  btn.textContent = "Show details";
  btn.addEventListener("click", function () {
    var open = card.classList.toggle("expanded");
    btn.textContent = open ? "Hide details" : "Show details";
    setupStackCards();
  });
  list.parentNode.insertBefore(btn, list);
});

function setupStackCards() {
  var cards = document.querySelectorAll("article");
  var header = document.querySelector("header");
  if (!cards.length || !header) { return; }
  var base = header.offsetHeight + 16;
  cards.forEach(function (card, i) {
    var stackTop = base + i * 14;
    var fitTop = window.innerHeight - card.offsetHeight - 16;
    card.style.top = Math.min(stackTop, fitTop) + "px";
  });
}
window.addEventListener("load", setupStackCards);
window.addEventListener("resize", setupStackCards);
setupStackCards();

//CAROUSEL CYCLE SECTION
var cycleStages = document.querySelectorAll(".stage");
var cyclePrev = document.getElementById("cycle-prev");
var cycleNext = document.getElementById("cycle-next");
var cycleIndex = 0;

function showCycle() {
  cycleStages.forEach(function (stage, i) {
    stage.setAttribute("data-pos", (i - cycleIndex + cycleStages.length) % cycleStages.length);
  });
}

if (cycleStages.length && cyclePrev && cycleNext) {
  cycleNext.addEventListener("click", function () {
    cycleIndex = (cycleIndex + 1) % cycleStages.length;
    showCycle();
  });
  cyclePrev.addEventListener("click", function () {
    cycleIndex = (cycleIndex - 1 + cycleStages.length) % cycleStages.length;
    showCycle();
  });
  showCycle();
}
/* Flip cards */
document.querySelectorAll(".flip-card").forEach(function (card) {
  card.addEventListener("click", function () {
    card.classList.toggle("flipped");
  });
});


/* SUSTAINABILITY PRACTICE BUTTONS */

document.querySelectorAll(".sustainability-practices").forEach(function (section) {

    const buttons = section.querySelectorAll(".practice-btn");
    const panels = section.querySelectorAll(".practice-panel");

    if (!buttons.length || !panels.length) {
        return;
    }

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedPractice = button.dataset.practice;

            /* Update selected button */
            buttons.forEach(function (item) {
                item.classList.toggle("active", item === button);
            });

            /* Show the matching information panel */
            panels.forEach(function (panel) {
                panel.classList.toggle(
                    "active",
                    panel.dataset.panel === selectedPractice
                );
            });

        });

    });

});

