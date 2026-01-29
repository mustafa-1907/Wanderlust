export default function renderEvents(data,date){
    return `
      <div class="event-card-image">
        <img src="${data.images[1]?.url || "default-image.jpg"}" alt="${data.name}">
        <span class="event-card-category">${data.type || "Event"}</span>
      </div>
      <div class="event-card-body">
        <h3>${data.name}</h3>
        <div class="event-card-info">
          <div><i class="fa-regular fa-calendar"></i> ${date}</div>
          <div><i class="fa-solid fa-location-dot"></i> ${data._embedded.venues[0].name}, ${data._embedded.venues[0].city.name}</div>
        </div>
        <div class="event-card-footer">
          <button class="btn-event"><i class="fa-regular fa-heart"></i> Save</button>
          <a href="${data.url}" target="_blank" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
        </div>
      </div>
    `
}