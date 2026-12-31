export const chapter = "Chapter - 11: Mineral Wealth of India";
export const noOfActivities = 3;

if (localStorage.getItem("activityNumber") == 1) {
  activityData = {
    "activity": "Tick the correct option:",
    "questions": [
      {
        "question": "What are mineral ores?",
        "optionA": "Rocks from which useful minerals are obtained",
        "optionB": "Clouds carrying rain",
        "optionC": "Crops ready for harvest",
        "correctAnswer": "Rocks from which useful minerals are obtained"
      },
      {
        "question": "What is mining?",
        "optionA": "Growing crops",
        "optionB": "Extracting minerals from the earth",
        "optionC": "Stitching cloth",
        "correctAnswer": "Extracting minerals from the earth"
      },
      {
        "question": "Which of these is a metal?",
        "optionA": "Salt",
        "optionB": "Coal",
        "optionC": "Copper",
        "correctAnswer": "Copper"
      },
      {
        "question": "Which metal is commonly used to make electric wires?",
        "optionA": "Copper",
        "optionB": "Gold only",
        "optionC": "Mercury",
        "correctAnswer": "Copper"
      },
      {
        "question": "Which ore is used to obtain aluminium?",
        "optionA": "Mica",
        "optionB": "Bauxite",
        "optionC": "Coal",
        "correctAnswer": "Bauxite"
      },
      {
        "question": "Which metal is especially light and used in aircraft?",
        "optionA": "Gold",
        "optionB": "Iron",
        "optionC": "Aluminium",
        "correctAnswer": "Aluminium"
      },
      {
        "question": "Which precious metal is used in jewellery?",
        "optionA": "Gold",
        "optionB": "Coal",
        "optionC": "Limestone",
        "correctAnswer": "Gold"
      },
      {
        "question": "What is another name for petroleum?",
        "optionA": "Fresh water",
        "optionB": "Crude oil",
        "optionC": "Black soil",
        "correctAnswer": "Crude oil"
      },
      {
        "question": "Where is crude oil processed into useful fuels?",
        "optionA": "Textile mill",
        "optionB": "Dairy",
        "optionC": "Refinery",
        "correctAnswer": "Refinery"
      },
      {
        "question": "Which mineral is used as an electrical insulator?",
        "optionA": "Mica",
        "optionB": "Copper",
        "optionC": "Iron",
        "correctAnswer": "Mica"
      }
    ]
  };
}

if (localStorage.getItem("activityNumber") == 2) {
  activityData = {
    "activity": "Fill in the blank with correct option:",
    "questions": [
      {
        "question": "Unwanted materials mixed with minerals are called ______.",
        "optionA": "crops",
        "optionB": "impurities",
        "optionC": "forests",
        "correctAnswer": "impurities"
      },
      {
        "question": "Minerals containing metals are called ______ minerals.",
        "optionA": "tidal",
        "optionB": "organic",
        "optionC": "metallic",
        "correctAnswer": "metallic"
      },
      {
        "question": "Iron is used to make tools, machines and ______.",
        "optionA": "bridges",
        "optionB": "cotton fibres",
        "optionC": "leaves",
        "correctAnswer": "bridges"
      },
      {
        "question": "Bhilai and Bokaro are associated with iron and ______ plants.",
        "optionA": "sugar",
        "optionB": "steel",
        "optionC": "paper",
        "correctAnswer": "steel"
      },
      {
        "question": "Bauxite is an ore of ______.",
        "optionA": "copper",
        "optionB": "gold",
        "optionC": "aluminium",
        "correctAnswer": "aluminium"
      },
      {
        "question": "______ is a fuel formed from ancient plant remains.",
        "optionA": "Coal",
        "optionB": "Salt",
        "optionC": "Mica",
        "correctAnswer": "Coal"
      },
      {
        "question": "Petrol and diesel are obtained by refining ______.",
        "optionA": "river water",
        "optionB": "petroleum",
        "optionC": "cotton",
        "correctAnswer": "petroleum"
      },
      {
        "question": "Mineral resources should be used ______ because supplies are limited.",
        "optionA": "without planning",
        "optionB": "wastefully",
        "optionC": "carefully",
        "correctAnswer": "carefully"
      },
      {
        "question": "Energy obtained from the Sun is called ______ energy.",
        "optionA": "solar",
        "optionB": "tidal",
        "optionC": "chemical only",
        "correctAnswer": "solar"
      },
      {
        "question": "Wind and sunlight are examples of ______ energy resources.",
        "optionA": "exhausted",
        "optionB": "renewable",
        "optionC": "metallic",
        "correctAnswer": "renewable"
      }
    ]
  };
}

if (localStorage.getItem("activityNumber") == 3) {
  activityData = {
    "activity": "Write 'True' for True and 'False' for False statements:",
    "questions": [
      {
        "question": "Minerals are useful natural resources.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Mining means growing wheat in fields.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "Iron is used to make many machines and tools.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Aluminium is obtained from bauxite.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Gold is usually used as a cheap road-building material.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "Petroleum is processed in refineries.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Coal and petroleum can be replaced instantly after use.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "Mica can act as an electrical insulator.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Mineral resources should be wasted because they are unlimited.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "Solar and wind energy can reduce our dependence on mineral fuels.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      }
    ]
  };
}

export var activityData;
