export const chapter = "Chapter - 1: Journey through Space";
export const noOfActivities = 3;

if (localStorage.getItem("activityNumber") == 1) {
  activityData = {
    "activity": "Tick the correct option:",
    "questions": [
      {
        "question": "What is the name of the huge explosion described as the beginning of the universe?",
        "optionA": "Revolution",
        "optionB": "Rotation",
        "optionC": "Big Bang",
        "correctAnswer": "Big Bang"
      },
      {
        "question": "Which galaxy contains our Solar System?",
        "optionA": "Milky Way",
        "optionB": "Andromeda",
        "optionC": "Whirlpool",
        "correctAnswer": "Milky Way"
      },
      {
        "question": "Which object is at the centre of our Solar System?",
        "optionA": "Earth",
        "optionB": "Sun",
        "optionC": "Moon",
        "correctAnswer": "Sun"
      },
      {
        "question": "How many planets are in our Solar System?",
        "optionA": "Nine",
        "optionB": "Seven",
        "optionC": "Eight",
        "correctAnswer": "Eight"
      },
      {
        "question": "Which planet is nearest to the Sun?",
        "optionA": "Mercury",
        "optionB": "Mars",
        "optionC": "Neptune",
        "correctAnswer": "Mercury"
      },
      {
        "question": "Which planet comes just after Earth in order from the Sun?",
        "optionA": "Venus",
        "optionB": "Mars",
        "optionC": "Saturn",
        "correctAnswer": "Mars"
      },
      {
        "question": "What is Earth's natural satellite?",
        "optionA": "Jupiter",
        "optionB": "Sun",
        "optionC": "Moon",
        "correctAnswer": "Moon"
      },
      {
        "question": "Why does the Moon shine?",
        "optionA": "It reflects sunlight",
        "optionB": "It makes its own light",
        "optionC": "It burns like a star",
        "correctAnswer": "It reflects sunlight"
      },
      {
        "question": "Which pair of planets has no natural satellites?",
        "optionA": "Earth and Mars",
        "optionB": "Mercury and Venus",
        "optionC": "Jupiter and Saturn",
        "correctAnswer": "Mercury and Venus"
      },
      {
        "question": "What do we call the paths along which planets move around the Sun?",
        "optionA": "Oceans",
        "optionB": "Continents",
        "optionC": "Orbits",
        "correctAnswer": "Orbits"
      }
    ]
  };
}

if (localStorage.getItem("activityNumber") == 2) {
  activityData = {
    "activity": "Fill in the blank with correct option:",
    "questions": [
      {
        "question": "Everything that exists is part of the ______.",
        "optionA": "universe",
        "optionB": "atmosphere",
        "optionC": "continent",
        "correctAnswer": "universe"
      },
      {
        "question": "A huge collection of stars, gas and dust is a ______.",
        "optionA": "satellite",
        "optionB": "galaxy",
        "optionC": "planet",
        "correctAnswer": "galaxy"
      },
      {
        "question": "The Milky Way is also called ______.",
        "optionA": "Indian Ocean",
        "optionB": "Thar Desert",
        "optionC": "Akash Ganga",
        "correctAnswer": "Akash Ganga"
      },
      {
        "question": "The family of the Sun is called the ______.",
        "optionA": "Solar System",
        "optionB": "Northern Plains",
        "optionC": "atmosphere",
        "correctAnswer": "Solar System"
      },
      {
        "question": "The Sun gives planets heat and ______.",
        "optionA": "soil",
        "optionB": "light",
        "optionC": "rain",
        "correctAnswer": "light"
      },
      {
        "question": "The planet between Mercury and Earth is ______.",
        "optionA": "Neptune",
        "optionB": "Uranus",
        "optionC": "Venus",
        "correctAnswer": "Venus"
      },
      {
        "question": "The farthest planet from the Sun is ______.",
        "optionA": "Neptune",
        "optionB": "Mercury",
        "optionC": "Earth",
        "correctAnswer": "Neptune"
      },
      {
        "question": "A natural satellite moves around a ______.",
        "optionA": "continent",
        "optionB": "planet",
        "optionC": "river",
        "correctAnswer": "planet"
      },
      {
        "question": "Pluto is now classified as a ______ planet.",
        "optionA": "ringed",
        "optionB": "giant",
        "optionC": "dwarf",
        "correctAnswer": "dwarf"
      },
      {
        "question": "Sunlight takes about 8 minutes and 20 seconds to reach ______.",
        "optionA": "Earth",
        "optionB": "the Sun",
        "optionC": "the Milky Way's edge",
        "correctAnswer": "Earth"
      }
    ]
  };
}

if (localStorage.getItem("activityNumber") == 3) {
  activityData = {
    "activity": "Write 'True' for True and 'False' for False statements:",
    "questions": [
      {
        "question": "The Sun is a star.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Our Solar System is part of the Milky Way.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "The Moon makes its own light.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "There are eight planets in our Solar System.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Venus is farther from the Sun than Neptune.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "Earth travels around the Sun.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Satellites travel around planets.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Mercury has many natural moons.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "Asteroids and comets are also found in the Solar System.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "The Sun looks small because it is farther away than all other stars.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      }
    ]
  };
}

export var activityData;
