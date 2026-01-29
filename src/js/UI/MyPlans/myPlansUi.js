import displayToastContainer from "../.././ToastContainer/toastContainer.js";

const plansContainer = document.getElementById("plans-content");

function addToFav(item, type) {
  let saved = JSON.parse(localStorage.getItem("fav")) || [];

  const normalizedItem = {
    ...item,
    type,
  };

  const isAlreadySaved = saved.some(
    (i) => JSON.stringify(i) === JSON.stringify(normalizedItem),
  );

  if (isAlreadySaved) {
    displayToastContainer("Already saved", "info", "circle");
    return;
  }

  saved.push(normalizedItem);
  localStorage.setItem("fav", JSON.stringify(saved));
  displayToastContainer("Saved", "success", "check");
  plansCount();
  renderPlans(saved);
  updateFilterCounts();
}

function plansCount() {
  const plansCount = document.getElementById("plans-count");
  plansCount.classList.remove("hidden");
  const favCounts = JSON.parse(localStorage.getItem("fav"));
  favCounts
    ? (plansCount.innerHTML = favCounts.length)
    : plansCount.classList.add("hidden");
}

function handelPlans(list) {
  updateFilterCounts();

  list.forEach((btn) => {
    btn.addEventListener("click", () => {
      list.forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");

      const dataFilter = btn.dataset.filter;
      const favCounts = JSON.parse(localStorage.getItem("fav")) || [];

      const filtered =
        dataFilter === "all"
          ? favCounts
          : favCounts.filter((item) => item.type === dataFilter);

      renderPlans(filtered);
    });
  });
}
function renderPlans(data) {
  plansContainer.innerHTML = "";

  if (!data.length) {
    plansContainer.innerHTML = clearRenderedPlans();
    return;
  }

  data.forEach((item, index) => {
    const plansCard = document.createElement("div");
    plansCard.classList.add("plan-card");
    plansCard.innerHTML = `
        <span class="plan-card-type ${item.type}">
          ${item.type}
        </span>

        <div class="plan-card-content">
          <h4>${item.localName || item.name || `Long WeekEnd `}</h4>

          <div class="plan-card-details">
            <div>
              <i class="fa-regular fa-calendar"></i>
              ${item.date || item.startDate || item.id}
            </div>

            <div>
              <i class="fa-solid fa-circle-info"></i>
              ${item.name || item.localName || ""}
            </div>
          </div>

          <div class="plan-card-actions">
            <button class="btn-plan-remove" data-index="${index}">
              <i class="fa-solid fa-trash"></i> Remove
            </button>
          </div>
        </div>
    `;
    plansContainer.appendChild(plansCard);
  });
}

function updateFilterCounts() {
  const fav = JSON.parse(localStorage.getItem("fav")) || [];

  const allCount = fav.length;
  const holidayCount = fav.filter((item) => item.type === "holiday").length;
  const eventCount = fav.filter((item) => item.type === "event").length;
  const longWeekendCount = fav.filter(
    (item) => item.type === "longweekend",
  ).length;

  document.getElementById("filter-all-count").innerText = allCount;
  document.getElementById("filter-holiday-count").innerText = holidayCount;
  document.getElementById("filter-event-count").innerText = eventCount;
  document.getElementById("filter-lw-count").innerText = longWeekendCount;
}
function clearRenderedPlans() {
  return `<div class="empty-state">
        <div class="empty-icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-heart-crack" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="heart-crack" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M119.4 44.1c23.3-3.9 46.8-1.9 68.6 5.3l49.8 77.5-75.4 75.4c-1.5 1.5-2.4 3.6-2.3 5.8s1 4.2 2.6 5.7l112 104c2.9 2.7 7.4 2.9 10.5 .3s3.8-7 1.7-10.4l-60.4-98.1 90.7-75.6c2.6-2.1 3.5-5.7 2.4-8.8L296.8 61.8c28.5-16.7 62.4-23.2 95.7-17.6C461.5 55.6 512 115.2 512 185.1v5.8c0 41.5-17.2 81.2-47.6 109.5L283.7 469.1c-7.5 7-17.4 10.9-27.7 10.9s-20.2-3.9-27.7-10.9L47.6 300.4C17.2 272.1 0 232.4 0 190.9v-5.8c0-69.9 50.5-129.5 119.4-141z"></path></svg></i></div>
        <h3>No Saved Plans Yet</h3>
        <p>Start exploring and save holidays, events, or long weekends you like!</p>
        <button class="btn-primary" onclick="navigateTo('discover')">
          <i data-fa-i2svg=""><svg class="svg-inline--fa fa-compass" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="compass" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm50.7-186.9L162.4 380.6c-19.4 7.5-38.5-11.6-31-31l55.5-144.3c3.3-8.5 9.9-15.1 18.4-18.4l144.3-55.5c19.4-7.5 38.5 11.6 31 31L325.1 306.7c-3.2 8.5-9.9 15.1-18.4 18.4zM288 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"></path></svg></i>
          Start Exploring
        </button>
      </div>`;
}
function clearlansBtn() {
  const clearlansBtn = document.getElementById("clear-all-plans-btn");

  clearlansBtn.addEventListener("click", () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete all!",
    }).then((result) => {
      if (!result.isConfirmed) return;

      localStorage.removeItem("fav");

      plansCount();
      updateFilterCounts();
      plansContainer.innerHTML = clearRenderedPlans();

      Swal.fire({
        title: "Deleted!",
        text: "All plans have been deleted.",
        icon: "success",
      });
    });
  });
}
function handleRemovePlan() {
  plansContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-plan-remove");
    if (!btn) return;

    const index = btn.dataset.index;

    Swal.fire({
      title: "Are you sure?",
      text: "This plan will be removed",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, remove it",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#d33",
    }).then((result) => {
      if (!result.isConfirmed) return;

      let fav = JSON.parse(localStorage.getItem("fav")) || [];

      fav.splice(index, 1);
      localStorage.setItem("fav", JSON.stringify(fav));

      renderPlans(fav);
      plansCount();
      updateFilterCounts();

      Swal.fire({
        title: "Removed!",
        text: "The plan has been removed.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    });
  });
}
export {
  plansCount,
  addToFav,
  renderPlans,
  handelPlans,
  handleRemovePlan,
  clearlansBtn,
};
