export function chatbot(text) {
    const message = text.toLowerCase().trim();

    // Greetings
    if (
        message.includes("hello") ||
        message.includes("hi") ||
        message.includes("hey") ||
        message.includes("good morning") ||
        message.includes("good afternoon")
    ) {
        return "Hello! 👋 How can I help you today?";
    }else if (
        message.includes("how are you") ||
        message.includes("good") ||
        message.includes("fine")
    ) {
        return "Am good,how may l help you"
    }

    // Date
    else if (
        message.includes("date") ||
        message.includes("today's date") ||
        message.includes("day")
    ) {
        return "Today's date is " + new Date().toDateString();
    }

    // Time
    else if (message.includes("time")) {
        return "The current time is " + 
        new Date().toLocaleTimeString();
    }

    // Dice
    else if (
        message.includes("roll a dice") ||
        message.includes("roll dice") ||
        message.includes("dice")
    ) {
        const dice = Math.floor(Math.random() * 6) + 1;

        return `🎲 You rolled a ${dice}`;
    }

    // Goodbye
    else if (
        message.includes("bye") ||
        message.includes("goodbye")
    ) {
        return "Goodbye! Have a wonderful day! 👋";
    }else if (
        message.includes("flip a coin") ||
        message.includes("coin")
    ){
      const coins = ["Head","Tail"]
      const result = coins[Math.floor(Math.random() * 2)]
      return `You got a ${result}`
    }

    // Unknown messages
    else {
        return "Sorry, I don't understand your message. Could you please rephrase it?";
    }
}
