// Pagination
var elCurrentPage = document.getElementById("currentpage");
var elServantList = document.getElementById("servantList");
var page = 1;
var perPage = 20;
var finalPage = 1;
var searchTerm = "";
var selectedClass = "All Classes";
var selectedRarity = "All Rarities";

var elFilterForm = document.getElementById("servantFilterForm");
var elSearch = document.getElementById("servantSearch");
var elClass = document.getElementById("servantClass");
var elRarity = document.getElementById("servantRarity");

// List
const getServants = async () => {
    elServantList.innerHTML = '';
    const response = await fetch('https://api.atlasacademy.io/export/NA/nice_servant_lore.json');
    const servants = await response.json();
    const excludedNPCs = [0, 83, 149, 151, 152, 168, 240, 333, 411, 412];

    const playableServants = servants
        .filter(servant => !excludedNPCs.includes(servant.collectionNo))
        .sort((a, b) => a.collectionNo - b.collectionNo);

    const filteredServants = playableServants.filter(servant => {
        const matchesName = servant.name.toLowerCase().includes(searchTerm);
        const matchesClass = selectedClass === "All Classes" ||
            servant.className.toLowerCase() === selectedClass.toLowerCase();
        const matchesRarity = selectedRarity === "All Rarities" ||
            servant.rarity === Number.parseInt(selectedRarity, 10);

        return matchesName && matchesClass && matchesRarity;
    });

    // Pagination
    finalPage = Math.max(1, Math.ceil(filteredServants.length / perPage));
    if (page > finalPage) {
        page = finalPage;
    }
    elCurrentPage.innerHTML = page;

    var startIndex = (page - 1) * perPage;
    var endIndex = Math.min(startIndex + perPage, filteredServants.length);

    if (filteredServants.length === 0) {
        elServantList.innerHTML = '<p class="text-center text-muted py-4">No servants found.</p>';
        return;
    }

    elServantList.innerHTML = '';

    for (var i = startIndex; i < endIndex; i++) {
        const servant = filteredServants[i];

        elServantList.innerHTML += `
                <div class="card">
                    <div class="card-body d-flex align-items-center gap-4">
                        <img src="${servant.extraAssets.status.ascension[1]}"
                             width="70" height="70"
                             class="rounded-circle bg-light"
                             style="object-fit: contain;">
    
                        <h5 class="mb-0">
                            #${servant.collectionNo} ${servant.name}
                        </h5>
    
                        <span class="badge">
                            ${servant.className.toUpperCase()}
                        </span>

                        <a href="view.html?collectionNo=${servant.collectionNo}&page=${page}"
                           class="btn btn-primary btn-sm ms-auto">
                            View Details
                        </a>
                    </div>
                </div>
            `;
    }
}

elFilterForm.addEventListener("submit", function (event) {
    event.preventDefault();
    searchTerm = elSearch.value.trim().toLowerCase();
    selectedClass = elClass.value;
    selectedRarity = elRarity.value;
    page = 1;
    getServants().catch(showSearchError);
});

elFilterForm.addEventListener("reset", function () {
    searchTerm = "";
    selectedClass = "All Classes";
    selectedRarity = "All Rarities";
    page = 1;
    getServants().catch(showSearchError);
});

function showSearchError(error) {
    console.error(error);
    elServantList.innerHTML =
        '<p class="text-center text-danger py-4">Unable to load servants. Please try again.</p>';
}

// Pagination
function prev() {
    page -= 1;
    if (page == 0) {
        page = finalPage;
    }
    getServants().catch(showSearchError);
}

function next() {
    page += 1;
    if (page > finalPage) {
        page = 1;
    }
    getServants().catch(showSearchError);
}

getServants().catch(showSearchError);