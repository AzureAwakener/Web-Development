// Servant Details
var elServantName = document.getElementById("servantName");
var elServantImage = document.getElementById("servantImage");
var elServantClass = document.getElementById("servantDetailClass");
var elServantRarity = document.getElementById("servantDetailRarity");
var elServantAtk = document.getElementById("servantAtk");
var elServantHp = document.getElementById("servantHp");
var elServantCards = document.getElementById("servantCards");
var elServantStats = document.getElementById("servantStats");
var elServantBio = document.getElementById("servantBio");
var servantAscensions;

var elServantNpImage = document.getElementById("servantNpImage");
var elNpName = document.getElementById("npName");
var elServantNpDescription = document.getElementById("servantNpDescription");

var elLoadingMessage = document.getElementById("loadingMessage");
var elErrorMessage = document.getElementById("errorMessage");
var elServantDetails = document.getElementById("servantDetails");

var elBacklink = document.getElementById("backlink");

const cardTypes = {
    1: { name: "Buster", color: "#dc3545" },
    2: { name: "Arts", color: "#0d6efd" },
    3: { name: "Quick", color: "#198754" }
};

// URL Parameters
const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);

const collectionNo = urlParams.get("collectionNo");
const page = urlParams.get("page");

// Backlink
if (page != null) {
    elBacklink.href = "index.html?page=" + page;
}

// Get Servant
const getServant = async () => {

    const response = await fetch(
        'https://api.atlasacademy.io/nice/NA/servant/' + collectionNo + '?lore=true'
    );

    if (!response.ok) {
        throw new Error("Unable to retrieve Servant.");
    }

    const servant = await response.json();

    // Servant Information
    elServantName.innerHTML = servant.name;
    elServantClass.innerHTML = servant.className.toUpperCase();
    elServantRarity.innerHTML = "★".repeat(servant.rarity);

    elServantAtk.innerHTML = servant.atkMax;
    elServantHp.innerHTML = servant.hpMax;

    // Servant Image
    servantAscensions = servant.extraAssets.charaGraph.ascension;

    elServantImage.src = servantAscensions[1];
    elServantImage.alt = servant.name;

    // Command Cards
    servant.cards.forEach(card => {
        const cardType = cardTypes[Number(card)];
        elServantCards.innerHTML += `
        <span class="command-card" style="background-color: ${cardType.color}">
            ${cardType.name}
        </span>
    `;
    });

    // Stats
    if (servant.profile && servant.profile.stats) {
        elServantStats.innerHTML = `
        <tr>
            <th scope="row">Strength</th>
            <td>${servant.profile.stats.strength}</td>
        </tr>
        <tr>
            <th scope="row">Endurance</th>
            <td>${servant.profile.stats.endurance}</td>
        </tr>
        <tr>
            <th scope="row">Agility</th>
            <td>${servant.profile.stats.agility}</td>
        </tr>
        <tr>
            <th scope="row">Magic</th>
            <td>${servant.profile.stats.magic}</td>
        </tr>
        <tr>
            <th scope="row">Luck</th>
            <td>${servant.profile.stats.luck}</td>
        </tr>
        <tr>
            <th scope="row">Noble Phantasm</th>
            <td>${servant.profile.stats.np}</td>
        </tr>
        <tr>
            <th scope="row">Alignment</th>
            <td>${servant.profile.stats.policy}</td>
        </tr>
        <tr>
            <th scope="row">Personality</th>
            <td>${servant.profile.stats.personality}</td>
        </tr>
        <tr>
            <th scope="row">Deity</th>
            <td>${servant.profile.stats.deity}</td>
        </tr>
    `;
    }

    // Biography
    if (servant.profile && servant.profile.comments) {
        elServantBio.innerHTML = servant.profile.comments
            .map((comment, index) => `
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#bio${index}">
                        Biography ${index + 1}
                    </button>
                </h2>

                <div id="bio${index}" class="accordion-collapse collapse"
                    data-bs-parent="#servantBio">

                    <div class="accordion-body">
                        ${comment.comment}
                    </div>

                </div>
            </div>
        `)
            .join("");
    }

    // Noble Phantasm
    const noblePhantasm = servant.noblePhantasms[0];

    if (noblePhantasm) {
        elNpName.innerHTML = noblePhantasm.name;
        elServantNpDescription.innerHTML = noblePhantasm.detail;

        if (noblePhantasm.icon) {
            elServantNpImage.src = noblePhantasm.icon;
        }
    }

    // Display Details
    elLoadingMessage.classList.add("d-none");
    elServantDetails.classList.remove("d-none");
}

function changeAscension(ascension) {
    elServantImage.src = servantAscensions[ascension];

    // Remove active status from all buttons
    for (var i = 1; i <= 4; i++) {
        document.getElementById("ascension" + i)
            .classList.remove("active");
    }

    // Highlight the selected button
    document.getElementById("ascension" + ascension)
        .classList.add("active");
}

// Check Servant Collection Number
if (collectionNo != null) {
    getServant().catch(() => {
        elLoadingMessage.classList.add("d-none");
        elErrorMessage.classList.remove("d-none");
    });
}
else {
    elLoadingMessage.classList.add("d-none");
    elErrorMessage.classList.remove("d-none");
}