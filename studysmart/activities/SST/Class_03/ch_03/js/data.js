export const chapter = "Chapter - 3: Land and Water";
export const noOfActivities = 3;

if (localStorage.getItem("activityNumber") == 1) {
  activityData = {
    "activity": "Tick the correct option:",
    "questions": [
      {
        "question": "What did many people long ago believe about Earth's shape?",
        "optionA": "It was a cube",
        "optionB": "It was flat",
        "optionC": "It was a triangle",
        "correctAnswer": "It was flat"
      },
      {
        "question": "What is a small model of Earth called?",
        "optionA": "Compass",
        "optionB": "Atlas",
        "optionC": "Globe",
        "correctAnswer": "Globe"
      },
      {
        "question": "What is a drawing of Earth on a flat surface called?",
        "optionA": "Map",
        "optionB": "Globe",
        "optionC": "Satellite",
        "correctAnswer": "Map"
      },
      {
        "question": "What is a book of maps called?",
        "optionA": "Diary",
        "optionB": "Atlas",
        "optionC": "Dictionary",
        "correctAnswer": "Atlas"
      },
      {
        "question": "Which instrument helps us find directions?",
        "optionA": "Clock",
        "optionB": "Thermometer",
        "optionC": "Compass",
        "correctAnswer": "Compass"
      },
      {
        "question": "How many main directions are there?",
        "optionA": "Four",
        "optionB": "Two",
        "optionC": "Six",
        "correctAnswer": "Four"
      },
      {
        "question": "On a map with north at the top, which direction is at the bottom?",
        "optionA": "East",
        "optionB": "South",
        "optionC": "West",
        "correctAnswer": "South"
      },
      {
        "question": "Which colour usually shows oceans on a globe?",
        "optionA": "Green",
        "optionB": "Brown",
        "optionC": "Blue",
        "correctAnswer": "Blue"
      },
      {
        "question": "How much of a globe's surface can we see from one side at a time?",
        "optionA": "About half",
        "optionB": "All of it",
        "optionC": "None of it",
        "correctAnswer": "About half"
      },
      {
        "question": "Why is a paper map easy to carry?",
        "optionA": "It must stay fixed to a wall",
        "optionB": "It can be folded or rolled",
        "optionC": "It is always made of stone",
        "correctAnswer": "It can be folded or rolled"
      }
    ]
  };
}

if (localStorage.getItem("activityNumber") == 2) {
  activityData = {
    "activity": "Fill in the blank with correct option:",
    "questions": [
      {
        "question": "Ferdinand Magellan began his sea voyage in ______.",
        "optionA": "1950",
        "optionB": "1911",
        "optionC": "1519",
        "correctAnswer": "1519"
      },
      {
        "question": "Magellan's expedition started from ______.",
        "optionA": "Spain",
        "optionB": "India",
        "optionC": "Australia",
        "correctAnswer": "Spain"
      },
      {
        "question": "The expedition began with ______ ships.",
        "optionA": "two",
        "optionB": "five",
        "optionC": "ten",
        "correctAnswer": "five"
      },
      {
        "question": "Photographs taken from ______ helped show Earth's shape.",
        "optionA": "wells",
        "optionB": "caves",
        "optionC": "space",
        "correctAnswer": "space"
      },
      {
        "question": "A globe shows Earth on a reduced ______.",
        "optionA": "scale",
        "optionB": "season",
        "optionC": "speed",
        "correctAnswer": "scale"
      },
      {
        "question": "On a north-up map, east is on the ______.",
        "optionA": "left",
        "optionB": "right",
        "optionC": "bottom",
        "correctAnswer": "right"
      },
      {
        "question": "On a north-up map, west is on the ______.",
        "optionA": "top",
        "optionB": "right",
        "optionC": "left",
        "correctAnswer": "left"
      },
      {
        "question": "The direction halfway between north and east is ______.",
        "optionA": "north-east",
        "optionB": "south-west",
        "optionC": "south-east",
        "correctAnswer": "north-east"
      },
      {
        "question": "The north-seeking end of a compass needle points towards ______.",
        "optionA": "south",
        "optionB": "north",
        "optionC": "west",
        "correctAnswer": "north"
      },
      {
        "question": "To see the other side of a globe, we must ______ it.",
        "optionA": "fold",
        "optionB": "flatten",
        "optionC": "turn",
        "correctAnswer": "turn"
      }
    ]
  };
}

if (localStorage.getItem("activityNumber") == 3) {
  activityData = {
    "activity": "Write 'True' for True and 'False' for False statements:",
    "questions": [
      {
        "question": "Earth is not flat.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "A globe is a model of Earth.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "An atlas is a book of stories.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "A map can show just one part of Earth.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "A globe can be folded like a sheet of paper.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "Maps use directions to help locate places.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "There are only two main directions.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "South-west is a sub-direction.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "On a north-up map, north is shown at the bottom.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "Magellan's surviving sailors returned to the place where their voyage began.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      }
    ]
  };
}

export var activityData;
