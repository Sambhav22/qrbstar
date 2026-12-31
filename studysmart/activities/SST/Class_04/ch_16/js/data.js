export const chapter = "Chapter - 16: Staying Connected";
export const noOfActivities = 3;

if (localStorage.getItem("activityNumber") == 1) {
  activityData = {
    "activity": "Tick the correct option:",
    "questions": [
      {
        "question": "What is communication?",
        "optionA": "Growing crops",
        "optionB": "Moving only goods",
        "optionC": "Sharing information and ideas",
        "correctAnswer": "Sharing information and ideas"
      },
      {
        "question": "Which is an example of private communication?",
        "optionA": "A personal telephone call",
        "optionB": "A television news broadcast",
        "optionC": "A newspaper edition",
        "correctAnswer": "A personal telephone call"
      },
      {
        "question": "Which service delivers letters and parcels?",
        "optionA": "Railway signalling only",
        "optionB": "Postal service",
        "optionC": "Weather service",
        "correctAnswer": "Postal service"
      },
      {
        "question": "Which device carries a person's voice over long distances?",
        "optionA": "Microscope",
        "optionB": "Compass",
        "optionC": "Telephone",
        "correctAnswer": "Telephone"
      },
      {
        "question": "What does e-mail stand for?",
        "optionA": "Electronic mail",
        "optionB": "Express machine",
        "optionC": "Earth map",
        "correctAnswer": "Electronic mail"
      },
      {
        "question": "What does a fax machine send?",
        "optionA": "Heavy furniture",
        "optionB": "Copies of documents",
        "optionC": "Fresh vegetables",
        "correctAnswer": "Copies of documents"
      },
      {
        "question": "What is mass communication?",
        "optionA": "Only writing a private diary",
        "optionB": "Only speaking to one friend",
        "optionC": "Sharing messages with many people at once",
        "correctAnswer": "Sharing messages with many people at once"
      },
      {
        "question": "Which medium provides news in printed form?",
        "optionA": "Newspaper",
        "optionB": "Radio",
        "optionC": "Telephone call",
        "correctAnswer": "Newspaper"
      },
      {
        "question": "Which medium broadcasts sound without pictures?",
        "optionA": "Television",
        "optionB": "Radio",
        "optionC": "Printed atlas",
        "correctAnswer": "Radio"
      },
      {
        "question": "Which medium lets us both watch and hear programmes?",
        "optionA": "Postcard",
        "optionB": "Radio",
        "optionC": "Television",
        "correctAnswer": "Television"
      }
    ]
  };
}

if (localStorage.getItem("activityNumber") == 2) {
  activityData = {
    "activity": "Fill in the blank with correct option:",
    "questions": [
      {
        "question": "Speaking, listening, reading and writing are ways to ______.",
        "optionA": "communicate",
        "optionB": "irrigate",
        "optionC": "mineralise",
        "correctAnswer": "communicate"
      },
      {
        "question": "In earlier times, trained ______ sometimes carried messages.",
        "optionA": "elephants only",
        "optionB": "pigeons",
        "optionC": "fish",
        "correctAnswer": "pigeons"
      },
      {
        "question": "A personal letter is a means of ______ communication.",
        "optionA": "road",
        "optionB": "mass",
        "optionC": "private",
        "correctAnswer": "private"
      },
      {
        "question": "The postal service can carry a package called a ______.",
        "optionA": "parcel",
        "optionB": "glacier",
        "optionC": "canal",
        "correctAnswer": "parcel"
      },
      {
        "question": "A portable telephone is commonly called a ______ phone.",
        "optionA": "postal",
        "optionB": "mobile",
        "optionC": "printed",
        "correctAnswer": "mobile"
      },
      {
        "question": "E-mail uses an internet connection and an e-mail ______.",
        "optionA": "railway ticket",
        "optionB": "postage stamp only",
        "optionC": "address",
        "correctAnswer": "address"
      },
      {
        "question": "Newspapers, radio and television are forms of mass ______.",
        "optionA": "media",
        "optionB": "transport",
        "optionC": "farming",
        "correctAnswer": "media"
      },
      {
        "question": "Radio programmes are heard in ______ form.",
        "optionA": "printed",
        "optionB": "audio",
        "optionC": "silent picture-only",
        "correctAnswer": "audio"
      },
      {
        "question": "Television is an ______-visual medium.",
        "optionA": "unheard",
        "optionB": "invisible",
        "optionC": "audio",
        "correctAnswer": "audio"
      },
      {
        "question": "Communication satellites help make live ______ possible.",
        "optionA": "telecasts",
        "optionB": "soil erosion",
        "optionC": "sand dunes",
        "correctAnswer": "telecasts"
      }
    ]
  };
}

if (localStorage.getItem("activityNumber") == 3) {
  activityData = {
    "activity": "Write 'True' for True and 'False' for False statements:",
    "questions": [
      {
        "question": "Communication includes sharing ideas and messages.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Gestures and signs can also communicate meaning.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Postal services deliver only aeroplanes.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "A personal e-mail can be private communication.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "A fax machine is mainly used to grow crops.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "Newspapers can inform many readers.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Radio requires listeners to read every message.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      },
      {
        "question": "Television uses both sound and pictures.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Modern technology has made long-distance communication faster.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "True"
      },
      {
        "question": "Mass communication means sending a message to only one person.",
        "optionA": "True",
        "optionB": "False",
        "correctAnswer": "False"
      }
    ]
  };
}

export var activityData;
