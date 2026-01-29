// ---------------------------------------------------------------------
//    Holidays Page UI
// ---------------------------------------------------------------------
export default function renderHolidays(day,month,dayName,name) {
  return `
    <div class="holiday-card-header">
      <div class="holiday-date-box">
        <span class="day">${day}</span>
        <span class="month">${month}</span>
      </div>
      <button class="holiday-action-btn">
        <i class="fa-regular fa-heart"></i>
      </button>
    </div>

    <h3>${name}</h3>
    <p class="holiday-name">${name}</p>

    <div class="holiday-card-footer">
      <span class="holiday-day-badge">
        <i class="fa-regular fa-calendar"></i> ${dayName}
      </span>
      <span class="holiday-type-badge">Holiday</span>
    </div>
  `;
}
