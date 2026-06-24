import { z } from "zod";

export const messageInputSchema = z.object({
  chatId: z.string().min(1, "Chat ID is required"),
  text: z.string().min(1, "Message is required"),
});

export const telegramMessageOptionsSchema = messageInputSchema.extend({
  botToken: z.string().min(1, "telegram bot token is required"),
});

export const telegramSendMessageRequestSchema = z.object({
  chat_id: z.string().min(1),
  text: z.string().min(1),
});

export const telegramSendMessageResponseSchema = z.object({
  ok: z.boolean(),
  result: z
    .object({
      message_id: z.number().optional(),
    })
    .optional(),
  description: z.string().optional(),
});
export const telegramMessageOutputSchema = z.object({
  ok: z.literal(true),
  chatId: z.string(),
  messageId: z.number(),
});

export type MessageInput = z.infer<typeof MessageEvent>;
export type TelegramMessageOptions = z.infer<
  typeof telegramMessageOptionsSchema
>;
export type TelegramMessageOutput = z.infer<typeof telegramMessageOutputSchema>;
