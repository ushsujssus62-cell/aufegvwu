const flagList = document.getElementById('list');


const apiUrl = "https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags";

async function getCountries() {
    try{
        const res = await fetch(apiUrl);
        const data = await res .json();
        console.log(data);
        renderCountries(data);
    }catch(error){
        console.error('Error fetching countries:', error)
    }

}
getCountries();


function renderCountries(davlatlar) {
    davlatlar.forEach(davlat => {
        const cards = document.createElement("li");
        cards.className = "bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-200";

        const capital = davlat.capital ? davlat.capital[0] : 'N/A';
        const countryName = davlat.name.common || davlat.name.official;

        cards.innerHTML = `
            <img src="${davlat.flags.svg}" alt="${davlat.name.common}" class="w-full h-40 object-cover">
            <div class="p-4">
                <h2 class="text-xl font-bold text-gray-800 mb-2">${countryName}</h2>
                <div class="border-t pt-3">
                    <p class="text-gray-600 text-sm"><span class="font-semibold">Poytakht:</span> ${capital}</p>
                </div>
            </div>
        `;

        flagList.append(cards);
    });
}
