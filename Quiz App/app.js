window.onload= function (){

Swal.fire({
  title: "Welcom Quiz App",
  text: "Madani quiz app",
  icon: "success"
});
}

var questions = [ 
  {
    question: "Q: Pakistan independence day of __",
    option1: "14th August 1971",
    option2: "14th August 1947",
    option3: "14th August 1948",
    corrAnswer: "14th August 1947"
  },
  {
    question: "Q: Pakistan enemy country",
    option1: "China",
    option2: "India",
    option3: "UAE",
    corrAnswer: "India"
  },
  {
    question: "Q: Pakistan friend country",
    option1: "China",
    option2: "India",
    option3: "Israel",
    corrAnswer: "China"
  },
  {
    question: "Pakistan have __ Nuclear Bombs",
    option1: "100+",
    option2: "150+",
    option3: "200+",
    corrAnswer: "150+"
  },
  {
    question: "Pakistan current Vice PM name is __",
    option1: "Ishaq Dar",
    option2: "Shehbaz Sharif",
    option3: "Mohsin Naqvi",
    corrAnswer: "Ishaq Dar"
  },
    {  question: "Pakistan current Flag color  is __",
    option1: "RED green",
    option2: "green white",
    option3: "Black White",
    corrAnswer: "green white"
  },

      {  question: "Pakistan Miltry Rank is 2023 __th",
    option1: "7th",
    option2: "12th",
    option3: "13th",
    corrAnswer: "7th"
  },
        {  question: "Jawan Pakkistan Founder Name is ",
    option1: "Sir Faraz",
    option2: "Ali mughal",
    option3: "Mr.Obama",
    corrAnswer: "Ali mughal",
  },
          {  question: "Pakistan divided in __ Provinces",
    option1: "14",
    option2: "3",
    option3: "4",
    corrAnswer: "4",
  },
 {  question: "Pakistan 2025 people Population in 2024 __ ",
    option1: "240M",
    option2: "250M",
    option3: "1billion",
    corrAnswer: "240M",
  },
];


var quesElement = document.getElementById("quest");
var option1 = document.getElementById("opt1");
var option2 = document.getElementById("opt2");
var option3 = document.getElementById("opt3");
var nextBtn = document.getElementById("butt");

let index = 0;
let score = 0;


function showQuestion() {
  quesElement.innerText = questions[index].question;
  option1.innerText = questions[index].option1;
  option2.innerText = questions[index].option2;
  option3.innerText = questions[index].option3;


  nextBtn.disabled = true;
}
showQuestion();


function Pak() {
  nextBtn.disabled = false; 
}

function nextQue() {
  let allInputs = document.getElementsByTagName("input");

  for (var i = 0; i < allInputs.length; i++) {
    if (allInputs[i].checked) {
      var userSelectedValue = allInputs[i].value;
      allInputs[i].checked = false;

      var selectedOption = questions[index]["option" + userSelectedValue];
      var correctAnswer = questions[index]["corrAnswer"];

      if (correctAnswer === selectedOption) {
        score++;
      }
    }
  }

  index++;

 if (index >= questions.length) {
  let percentage = ((score / questions.length) * 100);


  if (percentage >= 50) {
    Swal.fire({
      title: " Good Job!",
      text: "Your Score: " + percentage + "%",
      icon: "success",
    }).then(() => {
      location.reload(); 
    });
  } 

  else {
    Swal.fire({
      title: "⚠️ Try Again!",
      text: "Your Score: " + percentage + "You Are loser man ",
      icon: "warning",
    }).then(() => {
      location.reload();
    });  }
} else {
  showQuestion();
}
}