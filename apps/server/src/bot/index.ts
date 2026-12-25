import { Bot } from "grammy";
import env from "@rulefy/config";

const bot = new Bot(env.BOT_TOKEN, {
  client: {
    apiRoot: env.BOT_API_ROOT
  }
});

bot.command("start", (ctx) => ctx.reply("Hello! I'm your bot."));

export function startBot() {
  if (env.BOT_MODE === "webhook") {
    if (!env.BASE_URL) {
      throw new Error("BASE_URL is required for webhook mode");
    }

    const webhookUrl = `${env.BASE_URL}/bot${env.BOT_TOKEN}`;
    bot.api.setWebhook(webhookUrl);
  } else {
    bot.api.deleteWebhook()

    bot.start({
      onStart: (info) => {
        console.log(`Bot started as @${info.username}`);
      }
    });
  }
}
