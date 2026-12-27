import {App} from "@slack/bolt";
import {config} from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) { 
            await say (`Welcome to the channel <@${event.user}>!! You're now part of the reptile family...`);
        }
    });

    app.message('hello', async ({ message, say }) => {
    if (
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(`Greetings, my friend <@${message.user}>! 🦎`);
    }
    });


    app.command('/announce', async ({ command, ack, respond }) => {
        console.log("ANNOUNCE COMMAND RECEIVED!");
        await ack();

        await respond({ 
            text:`ATTENTION ATTENTION!! ✨${command.text}✨ is happening now!!!! JOIN THE HUDDLE! GO GO GO GO!`,
            response_type: 'in_channel'
        });
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info("Your Slack bot is running!");
})();
