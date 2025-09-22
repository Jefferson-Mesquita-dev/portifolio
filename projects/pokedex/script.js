async function buscarPokemon() {
  const nome = document.getElementById("pokeName").value.toLowerCase();
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);
  const data = await res.json();
  document.getElementById("resultado").innerHTML = `
    <h2>${data.name}</h2>
    <img src="${data.sprites.front_default}" alt="${data.name}">
  `;
}
