import { z } from "zod";
import { createRouter, authedQuery } from "./middleware";
import {
  findMessagesByUser,
  findSentMessages,
  findReceivedMessages,
  findUnreadMessages,
  findConversation,
  sendMessage,
  markMessageAsRead,
  deleteMessage,
  getUnreadCount,
} from "./queries/messages";

export const messageRouter = createRouter({
  inbox: authedQuery
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => findReceivedMessages(input.userId)),

  sent: authedQuery
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => findSentMessages(input.userId)),

  unread: authedQuery
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => findUnreadMessages(input.userId)),

  conversation: authedQuery
    .input(z.object({
      userId1: z.number(),
      userId2: z.number(),
    }))
    .query(({ input }) => findConversation(input.userId1, input.userId2)),

  myMessages: authedQuery.query(({ ctx }) =>
    findMessagesByUser(ctx.user.id)
  ),

  myUnread: authedQuery.query(({ ctx }) =>
    findUnreadMessages(ctx.user.id)
  ),

  unreadCount: authedQuery
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => getUnreadCount(input.userId)),

  myUnreadCount: authedQuery.query(({ ctx }) =>
    getUnreadCount(ctx.user.id)
  ),

  send: authedQuery
    .input(z.object({
      receiverId: z.number(),
      subject: z.string().optional(),
      content: z.string().min(1),
      parentId: z.number().optional(),
    }))
    .mutation(({ ctx, input }) =>
      sendMessage({ ...input, senderId: ctx.user.id })
    ),

  markRead: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => markMessageAsRead(input.id)),

  delete: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteMessage(input.id)),
});
