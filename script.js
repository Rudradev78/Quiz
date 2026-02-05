// let score = 0;
// let ques = [];

// function start() {
    
//     fetch("https://opentdb.com/api.php?amount=10&difficulty=easy&type=multiple")
//     .then((response)=>{
//         return (response.json());
//     })
//     .then((data)=>{
//         ques = data.results;
//         console.log(ques[0]);
//         openQuesBoard();
//     });
// }

// function openQuesBoard(){
//     document.getElementById("question-board").style.opacity=1;
//     document.getElementById("container").style.zIndex=3;
//     document.getElementById("question-board").style.zIndex=5;

//     let  count = 0;
//     let options = [];
//     while(count!==10){
//         //Setting Question and option for each iteration
//         document.getElementById("ques").innerText=ques[count].question;
//         options = ques[count].incorrect_answers;
//         options.push(ques[count].correct_answer);


//         for(let i = 0; i<4; i++){
//             document.querySelectorAll('.options').forEach(opt=>{
//                 let opId = Math.floor(Math.random()*4);
//                 while(document.getElementById(`op-${opId}`).innerText!==""){
    //                     opId = Math.floor(Math.random()*4);
    //                 }
    //                 document.getElementById(`op-${opId}`).innerText=options[i];
    //             });
    //         }
    //         options = [];
    //         count++;
    //     }
    // }
    
    
    
let score = 0;
let ques = [];
let current = 0;
let highScore = 0;
document.getElementById("highScore").innerText = highScore; 

function start() {
    fetch("https://opentdb.com/api.php?amount=10&difficulty=easy&type=multiple")
        .then(res => res.json())
        .then(data => {
            ques = data.results;
            openQuesBoard();
            showQuestion();
        });
}

function openQuesBoard() {
    document.getElementById("question-board").style.opacity = 1;
    document.getElementById("question-board").style.zIndex = 5;
    document.getElementById("container").style.zIndex = 3;
    document.getElementById("container").style.opacity = 0;
}

function showQuestion() {
    let q = ques[current];
    document.getElementById("ques").innerText = q.question;

    let options = [...q.incorrect_answers, q.correct_answer];
    options.sort(() => Math.random() - 0.5);

    document.querySelectorAll('.options').forEach((btn, i) => {
        btn.innerText = options[i];
        btn.onclick = () => checkAnswer(options[i]);
    });
}

function checkAnswer(selected) {
    if (selected === ques[current].correct_answer) {
        score++;
        alert(`Right Answer✅\n Score : ${score}`);
    }
    current++;

    if (current < 10) {
        showQuestion();
    } else {
        document.getElementById("score").innerText = score;
        document.getElementById("question-board").style.zIndex = 2;
        document.getElementById("result-board").style.opacity = 1;
        document.getElementById("result-board").style.zIndex = 5;
        
    }
}


function openHome(){
    document.getElementById("result-board").style.opacity = 0;
    document.getElementById("result-board").style.zIndex = 2;
    document.getElementById("question-board").style.zIndex = 2;
    document.getElementById("question-board").style.opacity = 0;
    document.getElementById("container").style.zIndex = 5;
    document.getElementById("container").style.opacity = 1;
    

    if(highScore<score)
        highScore=score;

    document.getElementById("highScore").innerText = highScore; 
    
    score = 0;
    ques = [];
    current = 0;
}

function setHighScore(){
    highScore=0;
    document.getElementById("highScore").innerText = 0; 
}