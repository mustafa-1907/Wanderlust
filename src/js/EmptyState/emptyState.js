export default function displayEmptyState(msg, desc, icon) {
  return ` <div class="empty-state">
              <div class="empty-icon">
              <i class="fa-solid fa-${icon}"></i>
              </div>
              <h3>${msg}</h3>
              <p>${desc}</p>
              <button id="back-home-btn" class="btn btn-primary" onclick="window.location.href = 'index.html'">
              <i class="fa-solid fa-globe"></i>
                Go to Dashboard
              </button>
            </div>`;
}
