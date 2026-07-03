var buttonColours=["red", "blue", "green", "yellow"];
var gamePattern=[];
var userClickedPattern=[];
var started=false;
var level=0;




function nextSequence(){
    userClickedPattern=[];
    level++;
    $("#level-title").text("Level " +level);  


    var randomNumber=Math.random();
    randomNumber= randomNumber*4;
    randomNumber=Math.floor(randomNumber);

    var randomChosenColour=buttonColours[randomNumber];

    gamePattern.push(randomChosenColour);

    $("#"+randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
    playsound(randomChosenColour);

  
  
}

$(".btn").on("click", function(){
    var userChosenColor=$(this).attr("id");
    userClickedPattern.push(userChosenColor);
    playsound(userChosenColor);
    animatePress(userChosenColor);


    checkAnswer(userClickedPattern.length-1);

})

function playsound(name){
    var audio=new Audio ('sounds/'+ name +'.mp3');
    audio.play();
}

function animatePress(currentColor){
    $("#"+currentColor).addClass("pressed");

    setTimeout(function(){
        $("#"+currentColor).removeClass("pressed");
    },100);
}

$(document).keydown(function(){   

    if (!started) { //started===false        
        nextSequence();
        started=true;      
        $("#level-title").text("Level "+level);  
        
    }
})

function checkAnswer(currentLevel) {
    if(gamePattern[currentLevel]===userClickedPattern[currentLevel]){
        console.log('success');

        if(userClickedPattern.length===gamePattern.length){
            setTimeout(function(){
                nextSequence();
            },1000);

            
        }
    }else{
        playsound("wrong");
       
        $("body").addClass("game-over");

        setTimeout(function name(params) {
            $("body").removeClass("game-over");
        },200);

        $("#level-title").text("Game Over, Press Any Key to Restart");  
        startover();

    }
}

function startover(){
    started=false;
    level=0;
    gamePattern=[];
    userClickedPattern=[];
}








