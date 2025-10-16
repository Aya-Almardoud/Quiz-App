// select elements
let countSpan = document.querySelector(".count span");
let bullets = document.querySelector(".bullets");
let bulletsSpanContainer = document.querySelector(".bullets .spans");
let quizArea = document.querySelector(".quiz-area");
let answersArea = document.querySelector(".answers-area");
let submitButton = document.querySelector(".submit-button");
let resultsContainer = document.querySelector(".results");
let countdownElement = document.querySelector(".countdown");
 
// set options
let currentIndex = 0;
let rightAnswers = 0;
let countdownInterval;


function getQuestions(){
    let myReq = new XMLHttpRequest();
    myReq.onreadystatechange = function(){
        if(this.readyState === 4 && this.status === 200){
            let questionsObject = JSON.parse(this.responseText);
            let qCount = questionsObject.length;
            // create bullets + add questions count
            createBullets(qCount);
            // add questions data
            addQuestionsData(questionsObject[currentIndex],qCount);
            // count down
            countdown(90,qCount);
            // get right answer 
            submitButton.onclick = ()=>{
                let rightAnswer = questionsObject[currentIndex]["right-answer"];
                currentIndex++;
                // check the answer
                checkAnswer(rightAnswer,qCount);
                // remove previous question
                quizArea.innerHTML = "";
                answersArea.innerHTML = "";
                // add next question
                addQuestionsData(questionsObject[currentIndex],qCount);
                clearInterval(countdownInterval);
                countdown(90,qCount);
                // handle active bullet
                handleBullets();
                // show results
                showResults(qCount);
            }
            
    }}
    myReq.open("GET","html_questions.json",true);
    myReq.send();
    
}
getQuestions();

function createBullets(num){
   countSpan.innerHTML = num;
   for (let i = 0; i < num; i++){
    let theBullet = document.createElement("span");
    if(i === 0){
        theBullet.className = "on";
    }
    bulletsSpanContainer.appendChild(theBullet);
   }
}
function addQuestionsData(obj,count){
   if(currentIndex < count){
    let questionTitle = document.createElement("h2");
   let questionText = document.createTextNode(obj.title);
   questionTitle.appendChild(questionText);
   quizArea.appendChild(questionTitle);
   // create answers
   for(let i = 1; i <= 4; i++){
    let mainDiv = document.createElement("div");
    mainDiv.className = "answer";
    // create radio input
    let radioInput = document.createElement("input");
    radioInput.type = "radio";
    radioInput.name = "question";
    radioInput.id = `answer-${i}`;
    radioInput.dataset.answer = obj[`answer-${i}`];
    if(i === 1){
        radioInput.checked = true;
    }
    //create label
    let theLabel = document.createElement("label");
    theLabel.htmlFor = `answer-${i}`;
    let theLabelText = document.createTextNode(`${obj[`answer-${i}`]}`);
    theLabel.appendChild(theLabelText);
    // append label and input into the main div
    mainDiv.appendChild(radioInput);
    mainDiv.appendChild(theLabel);
    answersArea.appendChild(mainDiv);
   }
   }
   
}
function checkAnswer(rAnswer,count){
    let answers = document.getElementsByName("question");
    let theChoosenAnswer;
    for(let i = 0; i < answers.length; i++){
        if(answers[i].checked){
            theChoosenAnswer = answers[i].dataset.answer;
        }
    }
    if(rAnswer === theChoosenAnswer){
        rightAnswers++;
    } 
}
function handleBullets(){
    let bulletsSpans = document.querySelectorAll(".bullets .spans span");
    let arrayOfSpans = Array.from(bulletsSpans);
    arrayOfSpans.forEach((span,index)=>{
        if(index === currentIndex){
            span.className = "on";
        }
    })
}
function showResults(count){
    if(currentIndex === count){
    quizArea.remove();
    answersArea.remove();
    submitButton.remove();
    bullets.remove();
    let theResults;
    if( rightAnswers > (count / 2) && rightAnswers < count){
        theResults = `<span class="good">Good</span>, ${rightAnswers} Out Of ${count}`;
    }
    else if(rightAnswers === count){
        theResults = `<span class="perfect">Perfect</span>, All Answers Are Right;`;
    }
    else {
        theResults = `<span class="bad">Bad</span>, ${rightAnswers} Out Of ${count}`;
    }
resultsContainer.innerHTML = theResults;
resultsContainer.style.padding = "20px";
resultsContainer.style.backgroundColor = "color(srgb 0.7434 0.8091 0.885)";
resultsContainer.style.borderRadius = "25px";
resultsContainer.style.marginTop = "10px";   


}}
function countdown(duration,count){
 if(currentIndex < count){
    let minutes, seconds;
    countdownInterval = setInterval(function(){
    minutes = parseInt(duration / 60);
    seconds = parseInt(duration % 60);
    minutes = minutes < 10 ? `0${minutes}`: minutes;
    seconds = seconds < 10 ? `0${seconds}`: seconds;
    countdownElement.innerHTML= `${minutes}:${seconds}`


  if(--duration < 0){
    clearInterval(countdownInterval);
    submitButton.click();

  }
 },1000);
 }
}