// Array of Pipes and Cisterns to store question and answer of this course
const pipesAndCisterns = [
    {
        question: "Two pipes A and B can fill a cistern in 37 minutes and 45 minutes respectively. Both pipes are opened. The cistern will be filled in just half an hour, if the B is turned off after:",
        answer: [
            { text:"5 min." , correct: false},
            { text:"9 min." , correct: true},
            { text:"10 min." , correct: false},
            { text:"15 min." , correct: false},
        ]
    },
    {
        question: "A tank is filled by three pipes with uniform flow. The first two pipes operating simultaneously fill the tank in the same time during which the tank is filled by the third pipe alone. The second pipe fills the tank 5 hours faster than the first pipe and 4 hours slower than the third pipe. The time required by the first pipe is: ",
        answer: [
            { text:"6 hours" , correct: false},
            { text:"10 hours" , correct: false},
            { text:"15 hours" , correct: true},
            { text:"30 hours" , correct: false},
        ]
    },
    {
        question: "Two pipes can fill a tank in 20 and 24 minutes respectively and a waste pipe can empty 3 gallons per minute. All the three pipes working together can fill the tank in 15 minutes. The capacity of the tank is: ",
        answer: [
            { text:"60 gallons" , correct: false},
            { text:"100 gallons" , correct: false},
            { text:"120 gallons" , correct: true},
            { text:"180 gallons" , correct: false},
        ]
    },
    {
        question: "A tank is filled in 5 hours by three pipes A, B and C. The pipe C is twice as fast as B and B is twice as fast as A. How much time will pipe A alone take to fill the tank? ",
        answer: [
            { text:"20 hours" , correct: false},
            { text:"25 hours" , correct: false},
            { text:"35 hours" , correct: true},
            { text:"Cannot be determined" , correct: false},
        ]
    },
    {
        question: "Two pipes A and B together can fill a cistern in 4 hours. Had they been opened separately, then B would have taken 6 hours more than A to fill the cistern. How much time will be taken by A to fill the cistern separately?  ",
        answer: [
            { text:"1 hour" , correct: false},
            { text:"2 hour" , correct: false},
            { text:"6 hour" , correct: true},
            { text:"8 hour" , correct: false},
        ]
    },
    {
        question: "Two pipes A and B can fill a tank in 20 and 30 minutes respectively. If both the pipes are used together, then how long will it take to fill the tank?  ",
        answer: [
            { text:"12 min" , correct: true},
            { text:"15 min" , correct: false},
            { text:"25 min" , correct: false},
            { text:"50 min" , correct: false},
        ]
    },
    {
        question: "Two pipes A and B can fill a tank in 15 minutes and 20 minutes respectively. Both the pipes are opened together but after 4 minutes, pipe A is turned off. What is the total time required to fill the tank? ",
        answer: [
            { text:"10 min. 20 sec." , correct: false},
            { text:"11 min. 45 sec." , correct: false},
            { text:"12 min. 30 sec." , correct: false},
            { text:"14 min. 40 sec." , correct: true},
        ]
    },
    {
        question: "One pipe can fill a tank three times as fast as another pipe. If together the two pipes can fill the tank in 36 minutes, then the slower pipe alone will be able to fill the tank in:  ",
        answer: [
            { text:"81 min." , correct: false},
            { text:"108 min." , correct: false},
            { text:"144 min." , correct: true},
            { text:"192 min." , correct: false},
        ]
    },
    {
        question: "A tap can fill a tank in 6 hours. After half the tank is filled, three more similar taps are opened. What is the total time taken to fill the tank completely? ",
        answer: [
            { text:"3 hrs 15 min" , correct: false},
            { text:"3 hrs 45 min" , correct: true},
            { text:"4 hrs" , correct: false},
            { text:"4 hrs 15 min" , correct: false},
        ]
    },
    {
        question: "Three pipes A, B and C can fill a tank in 6 hours. After working at it together for 2 hours, C is closed and A and B can fill the remaining part in 7 hours. The number of hours taken by C alone to fill the tank is:  ",
        answer: [
            { text:"10" , correct: false},
            { text:"12" , correct: false},
            { text:"14" , correct: true},
            { text:"16" , correct: false},
        ]
    },

];

// Array of Probability to store question and answer of this course
const Probability = [
    {
        question: "What is the probability of getting an even number when a dice is rolled?",
        answer: [
            { text:"1/5" , correct: false},
            { text:"1/2" , correct: true},
            { text:"1/3" , correct: false},
            { text:"1/4" , correct: false},
        ]
    },
    {
        question: "What is the probability of getting two tails when two coins are tossed?",
        answer: [
            { text:"1/3" , correct: false},
            { text:"1/6" , correct: false},
            { text:"1/2" , correct: false},
            { text:"1/4" , correct: true},
        ]
    },
    {
        question: "The tickets numbered from 1 to 20 are mixed up and then a ticket is drawn at random. What is the probability that the ticket has a number which is a multiple of 3 or 5?",
        answer: [
            { text:"9/20" , correct: true},
            { text:"9/24" , correct: false},
            { text:"9/27" , correct: false},
            { text:"9/30" , correct: false},
        ]
    },
    {
        question: "A box contains 2 red, 3 green, and 2 blue balls. What is the probability that none of the balls drawn is blue?",
        answer: [
            { text:"10/25" , correct: false},
            { text:"10/21" , correct: false},
            { text:"10/31" , correct: true},
            { text:"10/34" , correct: false},
        ]
    },
    {
        question: "In a bag, there are 8 red, 7 yellow and 6 green balls. If one ball is picked up at random, what is the probability that it is neither red nor green?",
        answer: [
            { text:"1/4" , correct: false},
            { text:"1/2" , correct: false},
            { text:"1/5" , correct: false},
            { text:"1/3" , correct: true},
        ]
    },
    {
        question: "What is the probability of getting a sum 5 from two throws of a dice?",
        answer: [
            { text:"1/9" , correct: true},
            { text:"1/8" , correct: false},
            { text:"1/7" , correct: false},
            { text:"1/6" , correct: false},
        ]
    },
    {
        question: "A man throws two dice simultaneously on the floor. What is the probability of getting two numbers whose product is even?",
        answer: [
            { text:"6/4" , correct: false},
            { text:"5/4" , correct: false},
            { text:"3/6" , correct: false},
            { text:"3/4" , correct: true},
        ]
    },
    {
        question: "In a group of students, there are 15 boys and 10 girls. If three students are selected at random, what is the probability that 1 girl and 2 boys are selected? ",
        answer: [
            { text:"21/46" , correct: true},
            { text:"21/36" , correct: false},
            { text:"21/26" , correct: false},
            { text:"21/56" , correct: false},
        ]
    },
    {
        question: "In a lottery, there are 5 prizes and 35 blanks. If a lottery is drawn at random what will be the probability of getting a prize?",
        answer: [
            { text:"1/5" , correct: false},
            { text:"1/6" , correct: false},
            { text:"1/7" , correct: false},
            { text:"1/8" , correct: true},
        ]
    },
    {
        question: "A man draws two cards together from a pack of 52 cards. What is the probability of both the cards being kings?",
        answer: [
            { text:"1/111" , correct: false},
            { text:"1/121" , correct: false},
            { text:"1/221" , correct: true},
            { text:"1/321" , correct: false},
        ]
    },

];

// Array of Problem on Ages to store question and answer of this course
const problemOnAges = [
    {
        question: "Age of Umesh will be 4 times the age of Reena in 6 years from today. If ages of Umesh and Mahesh are 7 times and 6 times the age of Reena respectively, what is present age of Umesh?",
        answer: [
            { text:"64 years" , correct: false},
            { text:"30 years" , correct: false},
            { text:"48 years" , correct: false},
            { text:"42 years" , correct: true},
        ]
    },
    {
        question: "Rohan's age is five times Ajay’s and seven-eighteenth of Meena’s age. The sum of the ages of all three of them is 132 years. How much younger is Ajay to Meena?",
        answer: [
            { text:"56 years" , correct: false},
            { text:"83 years" , correct: true},
            { text:"27 years" , correct: false},
            { text:"Cannot be determined" , correct: false},
        ]
    },
    {
        question: "The average age of 10 students and their teacher is 15 years. The average age of the first seven students is 15 yr and that of the last three is 11 yr. What is the teacher's age?",
        answer: [
            { text:"33 years" , correct: false},
            { text:"30 years" , correct: false},
            { text:"27 years" , correct: true},
            { text:"24 years" , correct: false},
        ]
    },
    {
        question: "Ram and Shyam’s average age is 65 years. The average age of Ram, Shyam and John is 53 years. What is the age of John?",
        answer: [
            { text:"29 years" , correct: true},
            { text:"31 years" , correct: false},
            { text:"59 years" , correct: false},
            { text:"45 years" , correct: false},
        ]
    },
    {
        question: "The present ages of Aman and Nina are 59 and 37 years, respectively. What was the ratio of the ages of Nina and Aman 13 years ago?",
        answer: [
            { text:"3:2" , correct: false},
            { text:"46:25" , correct: false},
            { text:"12:23" , correct: true},
            { text:"8:3" , correct: false},
        ]
    },
    {
        question: "Rohan is as much younger than Ajay as he is older than Meena. The sum of ages of Ajay and Meena is 108 years. How old is Rohan?",
        answer: [
            { text:"32 years" , correct: false},
            { text:"64 years" , correct: false},
            { text:"52 years" , correct: true},
            { text:"36 years" , correct: false},
        ]
    },
    {
        question: "Average age of a family of 4 members was 19 years, 4 years back. Birth of a new child kept the average age of the family same even today. How old is the child today?",
        answer: [
            { text:"4 years" , correct: false},
            { text:"1 year" , correct: false},
            { text:"2 years" , correct: false},
            { text:"3 years" , correct: true},
        ]
    },
    {
        question: "12 years ago, age of P was 3 times the age of Q. After 12 years, ratio of ages of Q to P will be 2:3. What is the present age of P?",
        answer: [
            { text:"54 years" , correct: false},
            { text:"36 years" , correct: true},
            { text:"24 years" , correct: false},
            { text:"144 years" , correct: false},
        ]
    },
    {
        question: "The present ages of A and B are 42 and 36 years, respectively. After K years, the ratio of ages of B to A will be 15:17.What is value of K?",
        answer: [
            { text:"9 years" , correct: true},
            { text:"12 years" , correct: false},
            { text:"5 years" , correct: false},
            { text:"3 years" , correct: false},
        ]
    },
    {
        question: "A father is 4 times as old as his son. 8 years hence, the ratio of father’s age to the son’s age will be 20:7. What is the sum of their present ages?",
        answer: [
            { text:"50" , correct: false},
            { text:"72" , correct: false},
            { text:"68" , correct: false},
            { text:"65" , correct: true},
        ]
    },

];

// Array of Profit and Loss to store question and answer of this course
const profitAndLoss = [
    {
        question: "A person sold a stove for Rs. 423 and incurred a loss of 6%. At what price would it be sold so as to earn a profit of 8%?",
        answer: [
            { text:"525" , correct: false},
            { text:"500" , correct: false},
            { text:"490" , correct: false},
            { text:"486" , correct: true},
        ]
    },
    {
        question: "A fruit seller buys lemons at 2 for a rupee and sells then at 5 for three rupees. His gain percent is ",
        answer: [
            { text:"10" , correct: false},
            { text:"15" , correct: false},
            { text:"20" , correct: true},
            { text:"25" , correct: false},
        ]
    },
    {
        question: "A sells a car to B at 10% loss. If B sells it for Rs. 54000 and gains 20%, the cost price of the car for A was",
        answer: [
            { text:"25000" , correct: false},
            { text:"50000" , correct: true},
            { text:"37500" , correct: false},
            { text:"60000" , correct: false},
        ]
    },
    {
        question: "Ramesh sold a statue for a price 25% higher than the original price of the statue. He had however bought the statue at 20% discount on the original price. With the profit of Rs. 2025, find the original price of the statue.",
        answer: [
            { text:"6000" , correct: false},
            { text:"7500" , correct: false},
            { text:"3500" , correct: false},
            { text:"4500" , correct: true},
        ]
    },
    {
        question: "The ratio of cost price and selling price is 4:5. The profit percent is",
        answer: [
            { text:"10%" , correct: false},
            { text:"20%" , correct: false},
            { text:"25%" , correct: true},
            { text:"30%" , correct: false},
        ]
    },
    {
        question: "If a person sells a ‘sari’ for Rs. 5200, making a profit of 30%, then the cost price of the sari is",
        answer: [
            { text:"4420" , correct: false},
            { text:"4000" , correct: true},
            { text:"3900" , correct: false},
            { text:"3800" , correct: false},
        ]
    },
    {
        question: "A shopkeeper earns a profit of 15% after selling a book at 20% discount on the printed price. The ratio of the cost price and printed price of the book is?",
        answer: [
            { text:"20:23" , correct: false},
            { text:"23:20" , correct: false},
            { text:"16:23" , correct: true},
            { text:"23:16" , correct: false},
        ]
    },
    {
        question: "Suman buys 160 chocolates for Rs. 480. She wanted to earn 30% profit by selling them. But Rakesh visited her and she gave him 25% of those chocolates at the cost price itself. But even after doing this, she earned a profit of 30% as decided. For how much did she sell each chocolate?",
        answer: [
            { text:"3.8" , correct: false},
            { text:"4.2" , correct: true},
            { text:"6" , correct: false},
            { text:"3" , correct: false},
        ]
    },
    {
        question: " Uma wants to gain 15% profit on her sale of sugar. She buys 120 kg of sugar at Rs. 24 per kg to mix with 180 kg of sugar bought at Rs. 28 per kg. She sells the sugar mix at ….",
        answer: [
            { text:"8159" , correct: false},
            { text:"9108" , correct: true},
            { text:"9756" , correct: false},
            { text:"8564" , correct: false},
        ]
    },
    {
        question: "Rohit got profit of 11½% by selling his old car. However he realized that had he sold it for Rs. 8100 more, his profit would be 38.5%. At what price did he buy the car?",
        answer: [
            { text:"44500" , correct: false},
            { text:"55000" , correct: false},
            { text:"41000" , correct: false},
            { text:"30000" , correct: true},
        ]
    },

];

const questionElement = document.getElementById("question"); // Question space
const answerButtons = document.getElementById("answer-buttons"); // All answer options
const nextButton = document.getElementById("next-btn"); // Next button on each question page
const quesCount = document.getElementById("ques"); // To keep track of question that is currently visible
const countDown = document.getElementById("timer"); // To keep up with the timer
let scoreElement = document.getElementById("score"); // Keep track of score
const topicElement = document.getElementById("title"); // Based on course topic name should be stored and shown

let currentQuestionIndex = 0; // STo store current question initially first i.e 0
let score = 0; // initial score is 0
let time; // keep up with timer
let interval; // create an interval of 100seconds for each course

var course = localStorage.getItem('course') ; // to get data from index.html and use course name here
var username = localStorage.getItem('name') ; // to get data from index.html and use their
let choice;
var count;

// To get the course value to select their respective questions array
function getCourse(){
    if (course === '1'){
        choice = pipesAndCisterns;
        topicElement.innerHTML = 'Pipes And Cisterns';
    }else if (course === '2'){
        choice = Probability;
        topicElement.innerHTML = 'Probability';
    }else if(course === '3'){
        choice = problemOnAges;
        topicElement.innerHTML = 'Problem On Ages';
    }else if(course === '4'){
        choice = profitAndLoss;
        topicElement.innerHTML = 'Profit And Loss';
    }
}

// Start the questions with their initial values and getting course vaue and show the wuestions
function startQuiz(){
    clearInterval(interval);
    time = 99;
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    countDown.style.display = "block";
    
    getCourse();

    showQuestion(choice);
    interval =  setInterval(updateCountdown,1000);
}

// Update the timer values and take it to 0 
function updateCountdown(){
    let seconds = time;
    countDown.innerHTML = `${seconds}`;
    time--;

    if(time <= -1 ){
        countDown.style.color = 'red';
        countDown.style.border = 'none';
        countDown.innerHTML = `TIMES UP!`;
        clearInterval(interval);
        showScore();
    }
}

// Show each question of their course and keeping the count on question number 
function showQuestion(questions){
    
    resetState();
    
    let currentQuestion = questions[currentQuestionIndex];
    let questionNumber = currentQuestionIndex + 1;
    quesCount.innerHTML = `${questionNumber} / ${questions.length}`;
    questionElement.innerHTML = `${currentQuestion.question}`;
    
    scoreElement.innerHTML = `Score:${score}`;
    currentQuestion.answer.forEach( function(answer){
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer);
    });
    
    count = questionNumber;
    if (count == '10'){
        nextButton.innerHTML = 'See Your result';
    }

}

// Resetting the state to initial state for each question so that new question takes place of previous question
function resetState(){
    nextButton.style.display = "none";
    
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
//Selecting the answer and checking if it is correct or not and if wrong show the correct one and next button
function selectAnswer(event){
    const selectedBtn = event.target;
    const isCorrect = selectedBtn.dataset.correct ==="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(function(button){
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";

}

// Take to result page and show the result while accesing the local storage
function showScore(){
    resetState();
    window.open("./result.html","_self");
    localStorage.setItem('time',99-time);
    localStorage.setItem('total',choice.length);
    localStorage.setItem('score',score);
    localStorage.setItem('attempt',count);

}

// What to do when next button is pressed 
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < choice.length){
        showQuestion(choice);
    }else{
        clearInterval(interval);
        showScore();
    }
}

// When the next button is clicked 
nextButton.addEventListener("click",function(){
    if(currentQuestionIndex < choice.length){
        handleNextButton();
    }else{
        clearInterval(interval);
        startQuiz();
    }
});


startQuiz();
