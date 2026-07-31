
# 📘 Assignment: Games in Python

## 🎯 Objective

Build an interactive Hangman game in Python that uses strings, loops, conditionals, and user input.

## 📝 Tasks

### 🛠️ Word Selection

#### Description
Create a list of possible words and choose one randomly for the player to guess.

#### Requirements
Completed program should:

- Define a list of at least 5 possible words.
- Randomly select one word from the list.
- Keep the chosen word hidden from the player.

### 🛠️ Guessing Loop

#### Description
Build the main game loop that asks the player for letter guesses and updates the displayed word progress.

#### Requirements
Completed program should:

- Accept one letter guess at a time from the user.
- Show the current progress with underscores for unknown letters (for example: `_ a _ g _ a _`).
- Track and display letters that have already been guessed.

### 🛠️ Win/Lose Conditions

#### Description
End the game when the player guesses the word or runs out of attempts, and show a final message.

#### Requirements
Completed program should:

- Track the number of incorrect guesses remaining.
- End the game with a win message when the word is fully guessed.
- End the game with a lose message when attempts reach zero.
- Reveal the correct word at the end of the game.
