const searchBtn = document.getElementById('searchBtn');

searchBtn.addEventListener('click', ()=>{
  const FullName = document.getElementById('fullName').value;
  fetch(`https://restcountries.com/v3.1/name/${FullName}?fullText=true`)
  .then((response) => response.json())
  .then((Data) => {
    console.log(Data);
    const Name = Data[0].name.common;
    const Flag = Data[0].flags.svg;
    const Capital = Data[0].capital;
    const Continents = Data[0].continents;
    const Population = Data[0].population;
    const Currencies = Object.values(Data[0].currencies[Object.keys(Data[0].currencies)]).toString().split(',').join(', ');
    const Languages = Object.values(Data[0].languages).toString().split(',').join(', ');

    const html = `<div class="display-Country">
      <img src="${Flag}" alt="">
      <p>${Name}</p>
    </div>
    <div class="country-Details">
      <p>Capital: <span>${Capital}</span></p>
      <p>Continent: <span>${Continents}</span></p>
      <p>Population: <span>${Population}</span></p>
      <p>Currency: <span>${Currencies}</span></p>
      <p>Common Language: <Span>${Languages}</Span></p>
    </div>`;

    document.querySelector('.js-results').innerHTML = html;
  })
})