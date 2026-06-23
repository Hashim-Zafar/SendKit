import { Command } from "commander"; //commander helps you build CLI tools

type TelegramResponse = {
  ok: boolean;
  result?: {
    message_id?: number;
  };
  description?: string;
};

const program = new Command(); //create a new CLI application

program
  .name("sendkit") //set the name of the CLI application
  .description("SendKit CLI") // set the description of the CLI application
  .command("telegram") //sub command , our CLI name is sendkit , then this sub command can be used as sendkit telegram
  .description("Send a Telegram message")
  //angular bracket means required argument , example : sendkit telegram 12345 "Hello world" , 12345 is the chatId and "Hello world" is the message
  .argument("<chatId>", "Telegram chat ID")
  .argument("<message>", "Message text to send")
  .action(async (chatId: string, message: string) => {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    //!guard clause
    if (!token) {
      console.log(
        "TELEGRAM_BOT_TOKEN is not set in the environment variables.",
      );
      process.exit(1);
    }
    //!guard clause
    if (!chatId) {
      console.log("Chat ID is required.");
      process.exit(1);
    }
    //!guard clause
    if (!message) {
      console.log("Message text is required");
      process.exit(1);
    }

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
        }),
      },
    );
    //parse the response from telegram API as telegramResponse type
    const data = (await response.json()) as TelegramResponse;
    //add a guard clause in case if something goes wrong
    if (!response.ok || !data.ok) {
      const detail = data.description || response.statusText;
      console.log(`Telegram API request Failed: ${detail}`);
      process.exit(1);
    }

    //extract the message id from the response and log it to the console
    const messageId = data.result?.message_id;

    console.log(`Sent telegram message to: ${chatId}`);
    if (messageId !== undefined) {
      console.log(`Telegram message ID: ${messageId} `);
    }
  });
//parseAsync reads the arguments , find the command and execute the action associated with that command
program.parseAsync(process.argv);
