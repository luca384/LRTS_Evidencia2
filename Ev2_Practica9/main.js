const loadCountryAPI = () => {
    fetch('https://restcountries.com/v3.1/all?fields=name,flags,region')
        .then(res => res.json())
        .then(data => displayCountries(data))
        .catch(err => console.error("Error al cargar la API:", err))
}

const displayCountries = countries => {
    console.log(countries)
    const countriesHTML = countries.map(country => getCountry(country))
    const container = document.getElementById('countries');
    container.innerHTML = countriesHTML.join('  ');
}

const getCountry = (country) =>{
    console.log(country)
    return `
        <div class="country-div">
        <img src="${country.flags.png}">
        <h2>${country.name.common}</h2>
        <h4>Poblacion: ${country.population}</h4>
        <h4>Region: ${country.region} </h4>
        </div>
    `
}

loadCountryAPI()