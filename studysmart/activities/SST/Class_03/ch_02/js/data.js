export const chapter = "Chapter - 2: Planet Earth";
export const noOfActivities = 3;

if (localStorage.getItem("activityNumber") == 1) {
  activityData = {
    "activity": "Tick the correct option:",
    "questions": [
      {
        "question": "What is the layer of air around Earth called?",
        "optionA": "Atmosphere",
        "optionB": "Axis",
        "optionC": "Orbit",
        "correctAnswer": "Atmosphere"
      },
      {
        "question": "Which gas forms the largest part of Earth's air?",
        "optionA": "Oxygen",
        "optionB": "Nitrogen",
        "optionC": "Carbon dioxide",
        "correctAnswer": "Nitrogen"
      },
      {
        "question": "About how much of Earth's surface is covered with water?",
        "optionA": "10 percent",
        "optionB": "30 percent",
        "optionC": "70 percent",
        "correctAnswer": "70 percent"
      },
      {
        "question": "Which is the largest ocean?",
        "optionA": "Pacific Ocean",
        "optionB": "Arctic Ocean",
        "optionC": "Indian Ocean",
        "correctAnswer": "Pacific Ocean"
      },
      {
        "question": "What are the seven huge land masses called?",
        "optionA": "Satellites",
        "optionB": "Continents",
        "optionC": "Galaxies",
        "correctAnswer": "Continents"
      },
      {
        "question": "Which is the largest continent?",
        "optionA": "Europe",
        "optionB": "Australia",
        "optionC": "Asia",
        "correctAnswer": "Asia"
      },
      {
        "question": "Which movement of Earth causes day and night?",
        "optionA": "Rotation",
        "optionB": "Revolution",
        "optionC": "Rainfall",
        "correctAnswer": "Rotation"
      },
      {
        "question": "How long does Earth take to complete one rotation?",
        "optionA": "7 days",
        "optionB": "24 hours",
        "optionC": "365 days",
        "correctAnswer": "24 hours"
      },
      {
        "question": "What is Earth's movement around the Sun called?",
        "optionA": "Irrigation",
        "optionB": "Rotation",
        "optionC": "Revolution",
        "correctAnswer": "Revolution"
      },
      {
        "question": "Which continent is the smallest?",
        "optionA": "Australia",
        "optionB": "Africa",
        "optionC": "Asia",
        "correctAnswer": "Australia"
      }
    ]
  };
}

if (localStorage.getItem("activityNumber") == 2) {
  activityData = {
    "activity": "Fill in the blank with correct option:",
    "questions": [
      {
        "question": "We live on the planet ______.",
        "optionA": "Mars",
        "optionB": "Earth",
        "optionC": "Venus",
        "correctAnswer": "Earth"
      },
      {
        "question": "About 21 percent of air is ______.",
        "optionA": "carbon dioxide",
        "optionB": "nitrogen",
        "optionC": "oxygen",
        "correctAnswer": "oxygen"
      },
      {
        "question": "About ______ percent of Earth's surface is land.",
        "optionA": "30",
        "optionB": "70",
        "optionC": "90",
        "correctAnswer": "30"
      },
      {
        "question": "There are ______ major oceans on Earth.",
        "optionA": "seven",
        "optionB": "five",
        "optionC": "nine",
        "correctAnswer": "five"
      },
      {
        "question": "The smallest ocean is the ______ Ocean.",
        "optionA": "Atlantic",
        "optionB": "Pacific",
        "optionC": "Arctic",
        "correctAnswer": "Arctic"
      },
      {
        "question": "There are ______ continents on Earth.",
        "optionA": "seven",
        "optionB": "five",
        "optionC": "eight",
        "correctAnswer": "seven"
      },
      {
        "question": "Earth spins around an imaginary line called its ______.",
        "optionA": "coast",
        "optionB": "axis",
        "optionC": "equator's shadow",
        "correctAnswer": "axis"
      },
      {
        "question": "Earth rotates from west to ______.",
        "optionA": "south",
        "optionB": "north",
        "optionC": "east",
        "correctAnswer": "east"
      },
      {
        "question": "Earth takes about 365 days and 6 hours to complete one ______.",
        "optionA": "revolution",
        "optionB": "rotation",
        "optionC": "day",
        "correctAnswer": "revolution"
      },
      {
        "question": "A leap year has ______ days.",
        "optionA": "365",
        "optionB": "366",
        "optionC": "360",
        "correctAnswer": "366"
      }
    ]
  };
}

if (localStorage.getItem("activityNumber") == 3) {
  activityData = {
    "activity": "Write 'True' for True and 'False' for False statements:",
    "questions": [
      {
        "question": "Earth has air, land and water.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Most of Earth's surface is covered with land.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "The Pacific is the largest ocean.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Australia is the largest continent.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "Earth remains still all the time.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "Rotation is the spinning of Earth on its axis.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Earth takes 24 hours to rotate once.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Earth revolves around the Moon.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "The path of Earth around the Sun is called its orbit.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Earth's orbit is described in the chapter as oval.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      }
    ]
  };
}

export var activityData;
