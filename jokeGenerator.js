const jokeBtn = document.getElementById('joke-btn');
const setupE1 = document.getElementById('setup');
const deliveryE1 = document.getElementById('delivery');
const loadingE1 = document.getElementById('loading');

async function fetchJoke () {

    loadingE1.classList.remove('hidden')
    setupE1.textContent = '';
    deliveryE1.textContent = '';
    jokeBtn.disable = true;

const response = await fetch( 'https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,racist,sexist');

const data = await response.json();

loadingE1.classList.add('hidden');
jokeBtn.disabled = false

if(data.type === 'single'){
    setupE1.textContext = '';
    deliveryE1.textContent = data.joke
}else{
    setupE1.textContent = data.setup;
    deliveryE1.textContent = data.delivery;
}

}
fetchJoke()

jokeBtn.addEventListener('click', fetchJoke);


