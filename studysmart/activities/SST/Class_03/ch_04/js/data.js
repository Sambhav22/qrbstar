export const chapter = "Chapter - 4: India: Land and Features";
export const noOfActivities = 3;

if (localStorage.getItem("activityNumber") == 1) {
  activityData = {
    "activity": "Tick the correct option:",
    "questions": [
      {
        "question": "In which continent is India located?",
        "optionA": "Europe",
        "optionB": "Africa",
        "optionC": "Asia",
        "correctAnswer": "Asia"
      },
      {
        "question": "Which mountains lie in the north of India?",
        "optionA": "Himalayas",
        "optionB": "Andes",
        "optionC": "Alps",
        "correctAnswer": "Himalayas"
      },
      {
        "question": "What makes the Northern Plains suitable for growing many crops?",
        "optionA": "Only bare rocks",
        "optionB": "Fertile soil",
        "optionC": "Very little water",
        "correctAnswer": "Fertile soil"
      },
      {
        "question": "What is another name for the Great Indian Desert?",
        "optionA": "Gobi Desert",
        "optionB": "Sahara Desert",
        "optionC": "Thar Desert",
        "correctAnswer": "Thar Desert"
      },
      {
        "question": "Which state contains a large part of the Thar Desert?",
        "optionA": "Rajasthan",
        "optionB": "Kerala",
        "optionC": "Assam",
        "correctAnswer": "Rajasthan"
      },
      {
        "question": "What is high land with a flat top called?",
        "optionA": "Island",
        "optionB": "Plateau",
        "optionC": "Valley",
        "correctAnswer": "Plateau"
      },
      {
        "question": "What is land with water on three sides called?",
        "optionA": "Mountain",
        "optionB": "Island",
        "optionC": "Peninsula",
        "correctAnswer": "Peninsula"
      },
      {
        "question": "Which soil in the Southern Plateau is good for growing cotton?",
        "optionA": "Black soil",
        "optionB": "Only beach sand",
        "optionC": "Snow-covered soil",
        "correctAnswer": "Black soil"
      },
      {
        "question": "What is land surrounded by water on all sides called?",
        "optionA": "Peninsula",
        "optionB": "Island",
        "optionC": "Plain",
        "correctAnswer": "Island"
      },
      {
        "question": "Where are the Andaman and Nicobar Islands?",
        "optionA": "Pacific Ocean",
        "optionB": "Arabian Sea",
        "optionC": "Bay of Bengal",
        "correctAnswer": "Bay of Bengal"
      }
    ]
  };
}

if (localStorage.getItem("activityNumber") == 2) {
  activityData = {
    "activity": "Fill in the blank with correct option:",
    "questions": [
      {
        "question": "The book divides India's physical features into ______ main divisions.",
        "optionA": "six",
        "optionB": "three",
        "optionC": "nine",
        "correctAnswer": "six"
      },
      {
        "question": "The Northern Plains lie to the ______ of the Northern Mountains.",
        "optionA": "north",
        "optionB": "south",
        "optionC": "west",
        "correctAnswer": "south"
      },
      {
        "question": "Melting Himalayan snow feeds many ______.",
        "optionA": "islands",
        "optionB": "deserts",
        "optionC": "rivers",
        "correctAnswer": "rivers"
      },
      {
        "question": "The Thar Desert receives very ______ rainfall.",
        "optionA": "little",
        "optionB": "heavy",
        "optionC": "constant",
        "correctAnswer": "little"
      },
      {
        "question": "The Southern Plateau is also called the ______ Plateau.",
        "optionA": "Northern",
        "optionB": "Peninsular",
        "optionC": "Coastal",
        "correctAnswer": "Peninsular"
      },
      {
        "question": "The Southern Plateau is rich in ______.",
        "optionA": "icebergs",
        "optionB": "snowfields",
        "optionC": "minerals",
        "correctAnswer": "minerals"
      },
      {
        "question": "The Arabian Sea lies to the ______ of the Indian peninsula.",
        "optionA": "west",
        "optionB": "east",
        "optionC": "north",
        "correctAnswer": "west"
      },
      {
        "question": "The Indian Ocean lies to the ______ of India.",
        "optionA": "north",
        "optionB": "south",
        "optionC": "east",
        "correctAnswer": "south"
      },
      {
        "question": "Lakshadweep is in the ______ Sea.",
        "optionA": "Mediterranean",
        "optionB": "Red",
        "optionC": "Arabian",
        "correctAnswer": "Arabian"
      },
      {
        "question": "The Coastal Plains lie on both sides of the Southern ______.",
        "optionA": "Plateau",
        "optionB": "Desert",
        "optionC": "Mountains",
        "correctAnswer": "Plateau"
      }
    ]
  };
}

if (localStorage.getItem("activityNumber") == 3) {
  activityData = {
    "activity": "Write 'True' for True and 'False' for False statements:",
    "questions": [
      {
        "question": "India has mountains, plains, deserts and islands.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "The Thar Desert is very wet throughout the year.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "The Northern Plains have fertile soil.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "The Southern Plateau is completely covered with snow.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "A plateau has a flat top.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "An island has water on only three sides.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "The Bay of Bengal is east of the Indian peninsula.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Lakshadweep is in the Bay of Bengal.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "Many Himalayan peaks remain covered with snow.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "The Coastal Plains are found only in the far north of India.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      }
    ]
  };
}

export var activityData;
