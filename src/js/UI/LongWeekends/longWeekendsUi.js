export default function renderLongWeekends(data,index){
return  `
      <div class="lw-card-header">
        <span class="lw-badge">
          <i class="fa-solid fa-calendar-days" ></i> ${data.dayCount} Days
        </span>
        <button class="holiday-action-btn" ">
          <i class="fa-regular fa-heart"></i>
        </button>
      </div>

      <h3>Long Weekend #${index + 1}</h3>
      <div class="lw-dates">
        <i class="fa-regular fa-calendar"></i>
        ${data.startDate} - ${data.endDate}
      </div>

      <div class="lw-info-box success">
        <i class="fa-solid fa-check-circle"></i>
        ${data.needBridgeDay ? "Extra day off needed" : "No extra days off needed!"}
      </div>
    `
}