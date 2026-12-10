console.log("Balatro Quiz ready")

//variables for the quiz
let playerName = ""
let currentIndex = 0
let correctCount = 0
let score = 0
let streak = 0
let bestScore = 0
let answered = false
let results = []

//An array containing all 8 true or false questions
const questions =
    ["There are more than 150 jokers in Balatro.", //false
        "Ante 16 requires more than 1 Billion chips", //true
        "You can play Balatro on a mobile phone.", //true
        "Planet cards upgrade your Jokers.", //false
        "The Glass Card has a chance to destroy itself when scored.", //true
        "Gold cards give money when scored.", //false
        "The most played hand in Balatro is a flush.", //true
        "Balatro has done a collab with The Binding Of Isaac."] //true
//An array containing all 8 answers to the questions
const answers =
    [false,
        true,
        true,
        false,
        true,
        false,
        true,
        true]