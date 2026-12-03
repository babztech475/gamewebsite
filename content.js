const currentUser = localStorage.getItem("game_current_user");

if (!currentUser) {
    window.location.href = "index.html";
}

const users = JSON.parse(localStorage.getItem("game_users") || "{}");
const user = users[currentUser];

if (!user) {
    localStorage.removeItem("game_current_user");
    window.location.href = "index.html";
}

document.getElementById("user-greeting").textContent = user.username;
document.getElementById("hero-username").textContent = user.username;

const platformNames = {
    pc: "PC",
    playstation: "PlayStation",
    xbox: "Xbox",
    nintendo: "Nintendo Switch",
    mobile: "Mobile"
};
document.getElementById("platform-badge").textContent = platformNames[user.platform] || user.platform;

document.getElementById("logout-btn").addEventListener("click", function () {
    localStorage.removeItem("game_current_user");
    window.location.href = "index.html";
});

function updateClock() {
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    document.getElementById("clock").textContent = time;
}
updateClock();
setInterval(updateClock, 1000);

const statValues = document.querySelectorAll(".stat-value[data-target]");
statValues.forEach(function (el) {
    const target = parseInt(el.getAttribute("data-target"), 10);
    const duration = 1200;
    const start = performance.now();

    function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = Math.floor(progress * target).toLocaleString();
        if (progress < 1) {
            requestAnimationFrame(tick);
        }
    }
    requestAnimationFrame(tick);
});

let onlinePlayers = 8472;
const onlineCount = document.getElementById("online-count");
onlineCount.textContent = onlinePlayers.toLocaleString();
setInterval(function () {
    const change = Math.floor(Math.random() * 41) - 20;
    onlinePlayers = Math.max(0, onlinePlayers + change);
    onlineCount.textContent = onlinePlayers.toLocaleString();
}, 2000);

const favoritesKey = "game_favorites";
let favorites = JSON.parse(localStorage.getItem(favoritesKey) || "[]");

document.querySelectorAll(".game-card").forEach(function (card) {
    const game = card.getAttribute("data-game");
    const btn = card.querySelector(".fav-btn");

    function renderFav() {
        if (favorites.indexOf(game) !== -1) {
            btn.innerHTML = "&#9733;";
            btn.classList.add("active");
            card.classList.add("favorite");
        } else {
            btn.innerHTML = "&#9734;";
            btn.classList.remove("active");
            card.classList.remove("favorite");
        }
    }
    renderFav();

    btn.addEventListener("click", function (event) {
        event.stopPropagation();
        const index = favorites.indexOf(game);
        if (index === -1) {
            favorites.push(game);
        } else {
            favorites.splice(index, 1);
        }
        localStorage.setItem(favoritesKey, JSON.stringify(favorites));
        renderFav();
    });
});

const players = [
    { name: "ShadowBlade", platform: "pc", score: 9850, wins: 320 },
    { name: "xX_NoSc0pe_Xx", platform: "xbox", score: 9410, wins: 305 },
    { name: "PhantomFury", platform: "playstation", score: 9020, wins: 298 },
    { name: "PixelPirate", platform: "pc", score: 8760, wins: 287 },
    { name: "LunarWolf", platform: "nintendo", score: 8210, wins: 271 },
    { name: "VenomStrike", platform: "pc", score: 7890, wins: 260 },
    { name: "IronTitan", platform: "xbox", score: 7540, wins: 248 },
    { name: "NovaByte", platform: "mobile", score: 7200, wins: 236 },
    { name: "GhostRider", platform: "playstation", score: 6930, wins: 224 },
    { name: "StormChaser", platform: "pc", score: 6610, wins: 210 },
    { name: "DarkMatter", platform: "nintendo", score: 6320, wins: 198 },
    { name: "CyberQueen", platform: "mobile", score: 6080, wins: 185 }
];

const chart = document.getElementById("leaderboard-chart");
const maxScore = Math.max.apply(null, players.map(function (p) { return p.score; }));

function renderLeaderboard(view) {
    const sorted = players.slice();

    if (view === "az") {
        sorted.sort(function (a, b) {
            return a.name.localeCompare(b.name);
        });
    } else {
        sorted.sort(function (a, b) {
            return b.score - a.score;
        });
    }

    chart.innerHTML = "";

    sorted.forEach(function (player, index) {
        const row = document.createElement("div");
        row.className = "lb-row";

        const rank = document.createElement("span");
        rank.className = "lb-rank";
        rank.textContent = index + 1;
        if (view === "top" && index < 3) {
            rank.classList.add("top");
        }

        const name = document.createElement("span");
        name.className = "lb-name";
        name.textContent = player.name;

        const platform = document.createElement("span");
        platform.className = "lb-platform";
        platform.textContent = platformNames[player.platform] || player.platform;

        const barWrap = document.createElement("span");
        barWrap.className = "lb-bar-wrap";
        const bar = document.createElement("span");
        bar.className = "lb-bar";
        bar.style.width = Math.round((player.score / maxScore) * 100) + "%";
        barWrap.appendChild(bar);

        const score = document.createElement("span");
        score.className = "lb-score";
        score.textContent = player.score.toLocaleString();

        row.appendChild(rank);
        row.appendChild(name);
        row.appendChild(platform);
        row.appendChild(barWrap);
        row.appendChild(score);
        chart.appendChild(row);
    });
}

const tabButtons = document.querySelectorAll(".tab-btn");
tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        tabButtons.forEach(function (b) {
            b.classList.remove("active");
        });
        btn.classList.add("active");
        renderLeaderboard(btn.getAttribute("data-view"));
    });
});

renderLeaderboard("top");

document.querySelectorAll(".register-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
        if (btn.classList.contains("registered")) {
            btn.classList.remove("registered");
            btn.textContent = "Register";
        } else {
            btn.classList.add("registered");
            btn.textContent = "Registered";
        }
    });
});

document.querySelectorAll(".like-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
        const countEl = btn.querySelector(".like-count");
        if (btn.classList.contains("liked")) {
            btn.classList.remove("liked");
            countEl.textContent = parseInt(countEl.textContent, 10) - 1;
        } else {
            btn.classList.add("liked");
            countEl.textContent = parseInt(countEl.textContent, 10) + 1;
        }
    });
});

document.querySelectorAll(".news-item").forEach(function (item) {
    item.addEventListener("click", function (event) {
        if (event.target.closest(".like-btn")) {
            return;
        }
        item.classList.toggle("open");
    });
});
