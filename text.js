
 var weatherCard = prompt(`Enter Season Name 
 Rainy ☔
 Hot 🔥
 Cold ⛄
 Cherry 🌸`)


if(weatherCard.toLowerCase() === 'rainy'){
    document.write(`
            <style>
        body{
          min-height: 100vh;
    background-image: url(https://i.pinimg.com/originals/80/ba/3e/80ba3e041f47810d6fc66a25325253a7.gif);
    background-size: cover;
    background-repeat: no-repeat;
        }
    </style>
    <h1 class="heading">Feel The <span>Rain</span> 🌧</h1>
    <div class="card card-r">
        <img src="https://i.pinimg.com/originals/6e/04/0b/6e040b9c6e4685ca199672e6999dd05f.gif"
        class="card-img-top" alt="Rainy Weather">

        <div class="card-body">

            <h1>Rainy Weather</h1>

            <h2 class="smiley1">&#128578;</h2>

            <p class="card-text">
            Let the beautiful raindrops wash away
            all your worries. Enjoy the peaceful
            beauty of rainy days and fresh nature.
            </p>
     <a class="text-t" href="./index.html"> <button class="cute-btn">Back💗</button></a>   
        
        </div>

    </div>

    `)

}


else if(weatherCard.toLowerCase() === 'hot'){

    document.write(`

    <h1 class="heading">Feel The <span>Sunshine</span> ☀</h1>

       <style>
        body{

          min-height: 100vh;
    /* background: linear-gradient(135deg, #101827, #1b344b, #243b55); */
    background-image: url(https://i.pinimg.com/originals/b9/4e/18/b94e18ea40626f10bc67eaba042ec415.gif);
    background-size: cover;
    background-repeat: no-repeat;
        }
    </style>


    <div class="card card-h">

        <img src="https://i.pinimg.com/originals/11/7c/da/117cda395f7a52aaf6d2cb30a94fcdb0.gif"
        class="card-img-top" alt="Hot Weather">

        <div class="card-body">
            <h1>Summer Vibes</h1>
            <h2 class="smiley1">&#128527;</h2>
            <p class="card-text">
            The sun is shining and the days
            are getting warmer. Enjoy the
            golden sunshine and summer vibes.
            </p>
     <a class="text-t" href="./index.html"> <button class="cute-btn">Back💗</button></a>   
     </div>

    </div>

    `)
}

else if(weatherCard.toLowerCase() === 'cold'){

    document.write(`

    <h1 class="heading">Feel The <span>Winter</span> ❄</h1>


            <style>
        body{
            
          min-height: 100vh;
    background-image: url(https://i.pinimg.com/originals/57/ba/fb/57bafb29b2b2d12ae1b527ca51a52be5.gif);
    background-size: cover;
    background-repeat: no-repeat;
        }
    </style>
    <div class="card card-c">
        <img src="https://i.pinimg.com/originals/ee/a8/4f/eea84fbd8df7c031a47b4e4b7b1fee91.gif"
        class="card-img-top" alt="Cold Weather">

        <div class="card-body">

            <h1>Winter Season</h1>

            <h2 class="smiley1">&#128564;</h2>

            <p class="card-text">
            Cold winds, cozy nights and
            beautiful winter mornings.
            Enjoy the magic of chilly weather.
            </p>
\     <a class="text-t" href="./index.html"> <button class="cute-btn">Back💗</button></a>   
        </div>

    </div>

    `)

}


else if(weatherCard.toLowerCase() === 'cherry'){

    document.write(`
    <h1 class="heading">Feel The <span>Blossom</span> 🌸</h1>

            <style>
        body{
            
          min-height: 100vh;
    background-image: url(https://i.pinimg.com/originals/19/10/5a/19105a121908b28a2588e889f9096f86.gif);
    background-size: cover;
    background-repeat: no-repeat;
        }
    </style>



    <div class="card card-s">

        <img src="https://i.pinimg.com/originals/62/cd/9f/62cd9fc45e6cec37720bc9955b9fbf20.gif"
        class="card-img-top" alt="Cherry Blossom">

        <div class="card-body">

            <h1>Cherry Blossom</h1>

            <h2 class="smiley1">&#128512;</h2>

            <p class="card-text">
            Beautiful pink flowers, soft breezes
            and peaceful spring days.
            Nature looks magical in blossom season.
            </p>
\     <a class="text-t" href="./index.html"> <button class="cute-btn">Back💗</button></a>   
        </div>

    </div>

    `)

}

else{

    document.write(`

                 <style>
        body{
        
          min-height: 100vh;
 background: linear-gradient(135deg, #101827, #1b344b, #243b55); 
    background-size: cover;
    background-repeat: no-repeat;
        }
    </style>
    <h1 class="head1">
    Oops! Wrong Season
    </h1>

    <div class="line"></div>

    <div class="display">

        <img class="imgeg"
        src="https://i.pinimg.com/736x/4a/04/8c/4a048cd4d4be181337e44a971cc8d265.jpg"
        alt="Wrong Input">

    </div>
    <br>

     <a class="text-t" href="./index.html"> <button class="cute-btn">Back💗</button></a>   
    `)

}
