
/*
//way 1
// we use fetch to request api
fetch("https://pokeapi.co/api/v2/pokemon/pikachu")

//if we want to know get or didn't we use 
//.then(Response => console.log(Response))

// we use then to get api after request success
.then(response => response.json())

// we use this then to get data
.then(data => console.log(data))

// catch error if request fail
.catch(error => console.error(error))*/

//way 2

async function fetchData() {
    try{
        const pokemonName = document
        .getElementById("pokemonName")
        .value
        .toLowerCase();

        const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
        );

        if(!response.ok){
            throw new Error("could not fetch resource");
        }

        const data = await response.json();
        console.log(data);
        
        const pokemonSprite = data.sprites.front_default;
        const imgElement=document.getElementById("pokemonSprite");
        imgElement.src = pokemonSprite;
        imgElement.style.display ="block";

    }
    catch(error){
        console.error(error);
    }
}