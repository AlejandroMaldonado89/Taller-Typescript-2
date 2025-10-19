import { series } from "./data.js";
const seriesTbody = document.getElementById('series');
const averageSeasons = document.getElementById('average-seasons');
// Elementos del detalle
const detailCard = document.getElementById('series-detail');
const detailImage = document.getElementById('detail-image');
const detailTitle = document.getElementById('detail-title');
const detailDescription = document.getElementById('detail-description');
const detailLink = document.getElementById('detail-link');
renderSeries(series);
averageSeasons.innerText = `${getSeasonsAverage(series).toFixed(1)}`;
function renderSeries(seriesList) {
    seriesTbody.innerHTML = '';
    seriesList.forEach(s => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
      <td>${s.id}</td>
      <td class="series-name">${s.name}</td>
      <td>${s.channel}</td>
      <td>${s.seasons}</td>
    `;
        tr.addEventListener('click', () => showSeriesDetail(s));
        seriesTbody.appendChild(tr);
    });
}
function getSeasonsAverage(seriesList) {
    let totalSeasons = 0;
    seriesList.forEach(s => totalSeasons += s.seasons);
    return totalSeasons / seriesList.length;
}
function showSeriesDetail(serie) {
    detailImage.src = serie.image;
    detailTitle.textContent = serie.name;
    detailDescription.textContent = serie.description;
    detailLink.href = serie.link;
    // Quitar clase d-none si está oculta
    detailCard.classList.remove('d-none');
}
//# sourceMappingURL=main.js.map