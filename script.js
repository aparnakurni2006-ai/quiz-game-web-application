const questions = [

{
question:"What does HTML stand for?",
answers:[
{text:"Hyper Text Markup Language",correct:true},
{text:"High Text Machine Language",correct:false},
{text:"Hyper Tool Multi Language",correct:false},
{text:"None",correct:false}
]
},

{
question:"Which language styles webpages?",
answers:[
{text:"HTML",correct:false},
{text:"CSS",correct:true},
{text:"Python",correct:false},
{text:"Java",correct:false}
]
},

{
question:"Which language makes webpages interactive?",
answers:[
{text:"JavaScript",correct:true},
{text:"C++",correct:false},
{text:"SQL",correct:false},
{text:"PHP",correct:false}
]
},

{
question:"Which tag creates a link in HTML?",
answers:[
{text:"<a>",correct:true},
{text:"<p>",correct:false},
{text:"<h1>",correct:false},
{text:"<img>",correct:false}
]
},

{
question:"Which company developed JavaScript?",
answers:[
{text:"Netscape",correct:true},
{text:"Google",correct:false},
{text:"Microsoft",correct:false},
{text:"IBM",correct:false}
]
},

{
question:"Which CSS property changes text color?",
answers:[
{text:"font-color",correct:false},
{text:"text-color",correct:false},
{text:"color",correct:true},
{text:"font-style",correct:false}
]
},

{
question:"Which symbol is used for comments in JS?",
answers:[
{text:"//",correct:true},
{text:"##",correct:false},
{text:"<!-- -->",correct:false},
{text:"**",correct:false}
]
},

{
question:"Which HTML tag shows an image?",
answers:[
{text:"<img>",correct:true},
{text:"<image>",correct:false},
{text:"<pic>",correct:false},
{text:"<src>",correct:false}
]
},

{
question:"Which method prints in console?",
answers:[
{text:"console.print()",correct:false},
{text:"console.log()",correct:true},
{text:"print()",correct:false},
{text:"log()",correct:false}
]
},

{
question:"Which HTML tag creates a paragraph?",
answers:[
{text:"<p>",correct:true},
{text:"<para>",correct:false},
{text:"<text>",correct:false},
{text:"<pg>",correct:false}
]
}

]

const startBtn=document.getElementById("start-btn")
const quizScreen=document.getElementById("quiz-screen")
const startScreen=document.getElementById("start-screen")
const questionElement=document.getElementById("question")
const answersElement=document.getElementById("answers")
const nextBtn=document.getElementById("next-btn")
const resultScreen=document.getElementById("result-screen")
const scoreElement=document.getElementById("score")
const progressBar=document.getElementById("progress-bar")
const timeDisplay=document.getElementById("time")

let currentQuestion=0
let score=0
let timer
let timeLeft=15

startBtn.onclick=()=>{
startScreen.classList.add("hide")
quizScreen.classList.remove("hide")
showQuestion()
}

function showQuestion(){

resetState()

let q=questions[currentQuestion]

questionElement.innerText=q.question

progressBar.style.width=((currentQuestion)/questions.length)*100+"%"

q.answers.forEach(answer=>{

let button=document.createElement("button")

button.innerText=answer.text

button.classList.add("answer-btn")

answersElement.appendChild(button)

if(answer.correct){
button.dataset.correct=true
}

button.onclick=selectAnswer

})

startTimer()

}

function resetState(){

answersElement.innerHTML=""
nextBtn.style.display="none"

clearInterval(timer)

timeLeft=15

timeDisplay.innerText=timeLeft

}

function startTimer(){

timer=setInterval(()=>{

timeLeft--

timeDisplay.innerText=timeLeft

if(timeLeft==0){
clearInterval(timer)
nextBtn.style.display="block"
}

},1000)

}

function selectAnswer(e){

clearInterval(timer)

const selected=e.target

const correct=selected.dataset.correct==="true"

if(correct){
selected.classList.add("correct")
score++
}else{
selected.classList.add("wrong")
}

Array.from(answersElement.children).forEach(btn=>{

if(btn.dataset.correct==="true"){
btn.classList.add("correct")
}

btn.disabled=true

})

nextBtn.style.display="block"

}

nextBtn.onclick=()=>{

currentQuestion++

if(currentQuestion<questions.length){
showQuestion()
}else{
showResult()
}

}

function showResult(){

quizScreen.classList.add("hide")

resultScreen.classList.remove("hide")

scoreElement.innerText="Your Score: "+score+" / "+questions.length

}