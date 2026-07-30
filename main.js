const APIKEY = "dd66443d";

let hozirgiSahifa = 1;
let qidiruvSozi = "";
let jamiNatija = 0;

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const results = document.getElementById("results");
const prevBtn = document.getElementById("prevBtn");
const pageInfo = document.getElementById("pageInfo");
const nextBtn = document.getElementById("nextBtn");

searchBtn.addEventListener("click", qidirish);
prevBtn.addEventListener("click", oldingiSahifa);
nextBtn.addEventListener("click", keyingiSahifa);

searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        qidirish();
    }
});

function qidirish() {
    qidiruvSozi = searchInput.value.trim();

    if (qidiruvSozi === "") {
        alert("Film nomini kiriting!");
        return;
    }

    hozirgiSahifa = 1;
    filmlarniKorsat();
}

async function filmlarniKorsat() {

    results.innerHTML = "<h2>Yuklanmoqda...</h2>";

    try {

        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${APIKEY}&s=${encodeURIComponent(qidiruvSozi)}&page=${hozirgiSahifa}`
        );

        const data = await response.json();

        results.innerHTML = "";

        if (data.Response === "False") {
            results.innerHTML = `<h2>${data.Error}</h2>`;
            pageInfo.textContent = "";
            prevBtn.disabled = true;
            nextBtn.disabled = true;
            return;
        }

        jamiNatija = Number(data.totalResults);

        data.Search.forEach(film => {

            const poster = film.Poster !== "N/A"
                ? film.Poster
                : "https://via.placeholder.com/300x450?text=No+Image";

            results.innerHTML += `
                <div class="film-card">
                    <img src="${poster}" alt="${film.Title}">
                    <h3>${film.Title}</h3>
                    <p>${film.Year}</p>
                </div>
            `;
        });

        pageInfo.textContent = `Sahifa ${hozirgiSahifa}`;

        prevBtn.disabled = hozirgiSahifa === 1;
        nextBtn.disabled = hozirgiSahifa * 10 >= jamiNatija;

    } catch (err) {
        console.error(err);
        results.innerHTML = "<h2>Xatolik yuz berdi!</h2>";
    }
}

function oldingiSahifa() {
    if (hozirgiSahifa > 1) {
        hozirgiSahifa--;
        filmlarniKorsat();
    }
}

function keyingiSahifa() {
    if (hozirgiSahifa * 10 < jamiNatija) {
        hozirgiSahifa++;
        filmlarniKorsat();
    }
}