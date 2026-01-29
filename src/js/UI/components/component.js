// ---------------------------------------------------------------------------------------
// ----------------- Handel Time(Header) , Navigation In Sidebar -------------------------
// ---------------------------------------------------------------------------------------
function toggleMenu() {
  const menuToggle = document.getElementById("mobile-menu-btn");
  const sideBar = document.getElementById("sidebar");
  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    sideBar.classList.toggle("open");
  });
}
document.addEventListener("click", (e) => {
  e.stopPropagation();
  const sideBar = document.getElementById("sidebar");
  sideBar.classList.remove("open");
});

function handleSidebar() {
  const links = document.querySelectorAll(".sidebar-nav a");
  const sections = document.querySelectorAll("main section");
  const headerTitle = document.getElementById("page-title");
  const headerSubtitle = document.getElementById("page-subtitle");

  const headerData = {
    dashboard: {
      title: "Dashboard",
      subtitle: "Welcome back!",
      path: "/dashboard",
    },
    holidays: {
      title: "Holidays",
      subtitle: "Explore public holidays around the world",
      path: "/holidays",
    },
    events: {
      title: "Events",
      subtitle: "Check upcoming events",
      path: "/events",
    },
    weather: {
      title: "Weather",
      subtitle: "See current weather",
      path: "/weather",
    },
    longWeekends: {
      title: "Long Weekends",
      subtitle: "Plan your long weekends",
      path: "/longWeekends",
    },
    sunTimes: {
      title: "Sun Times",
      subtitle: "Track sunrise/sunset",
      path: "/sunTimes",
    },
    myPlans: {
      title: "My Plans",
      subtitle: "Review your trips",
      path: "/plans",
    },
  };

  links.forEach((link) => {
    const dataValue = link.getAttribute("data-view");

    link.addEventListener("click", () => {
      links.forEach((e) => e.classList.remove("active"));
      link.classList.add("active");

      sections.forEach((sec) => {
        sec.classList.remove("active");
        if (sec.id === dataValue + "-view") {
          sec.classList.add("active");
        }
      });

      if (headerData[dataValue]) {
        headerTitle.textContent = headerData[dataValue].title;
        headerSubtitle.textContent = headerData[dataValue].subtitle;
      }
      
    });
  });
}

function curretTime() {
  const currentDatetime = document.getElementById("current-datetime");
  const now = new Date();
  const options = {
    weekday: "short",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };
  const formattedDate = now.toLocaleString("en-US", options);
  currentDatetime.textContent = formattedDate;
  setInterval(curretTime, 1000);
}

export { toggleMenu, handleSidebar, curretTime };
