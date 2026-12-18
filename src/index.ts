import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

( async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel  === process.env.CHANNEL_ID) {
            await say(`<@${event.user}>, Welcome To The Channel!\nHave Fun And Talk About CHEESE`)
        }
    });

    app.event('member_left_channel', async ({ event, say }) => {
        if (event.channel  === process.env.CHANNEL_ID) {
            await say(`We Just Lost <@${event.user}>! :(`)
        }
    });

    app.message(/cheese/i, async ({ message, client, logger }) => {
        if (message.subtype !== undefined || 'bot_id' in message) {
            return;
        }

        if (message.channel === process.env.CHANNEL_ID) {
            try {
                await client.reactions.add({
                    channel: message.channel,
                    timestamp: message.ts,
                    name: 'cheese_wedge',
      });
        } catch (error) {
            logger.error('Failed to add reaction:', error);
        }
        }
});

    app.message(/milk/i, async ({ message, client, logger }) => {
        if (message.subtype !== undefined || 'bot_id' in message) {
            return;
        }

        if (message.channel === process.env.CHANNEL_ID) {
            try {
                await client.reactions.add({
                    channel: message.channel,
                    timestamp: message.ts,
                    name: 'milkbucket-1-1-c122',
                });
            } catch (error) {
                logger.error('Failed to add reaction:', error);
            }
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info("Slack Bot Is Running");
})();