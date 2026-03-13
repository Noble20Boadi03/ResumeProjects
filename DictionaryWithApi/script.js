const url = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

const results = document.getElementById('results');
const sound = document.getElementById('sound');
const searchBtn = document.getElementById('search-btn');

searchBtn.addEventListener('click', ()=>{
  let word = document.getElementById('inp-word').value;
  fetch(`${url}${word}`).then((response) => response.json()).then((Data) => {
    console.log(Data);
    results.innerHTML = `
    <div class="word">
        <h3>${word}</h3>
        <button onclick="playSound()">
          <i class="fa-solid fa-volume-high"></i>
        </button>
      </div>
      <div class="details">
        <p>${Data[0].meanings[0].partOfSpeech}</p>
        <p>/${Data[0].phonetics[0].text}/</p>
      </div>
      <p class="meaning">
        ${Data[0].meanings[0].definitions[0].definition}
      </p>
        <p class="word-example"> 
         ${Data[0].meanings[0].definitions[0].example || ''}
       </p>
       `;
       sound.setAttribute("src", `${Data[0].phonetics[1].audio}`);

  });
});

function playSound(){
  sound.play();
}