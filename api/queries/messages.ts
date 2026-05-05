import { eq, and, desc, or } from "drizzle-orm";
import { getDb } from "./connection";
import { messages } from "@db/schema";

export async function findMessagesByUser(userId: number) {
  return getDb().query.messages.findMany({
    where: or(
      eq(messages.senderId, userId),
      eq(messages.receiverId, userId)
    ),
    orderBy: desc(messages.createdAt),
  });
}

export async function findSentMessages(userId: number) {
  return getDb().query.messages.findMany({
    where: eq(messages.senderId, userId),
    orderBy: desc(messages.createdAt),
  });
}

export async function findReceivedMessages(userId: number) {
  return getDb().query.messages.findMany({
    where: eq(messages.receiverId, userId),
    orderBy: desc(messages.createdAt),
  });
}

export async function findUnreadMessages(userId: number) {
  return getDb().query.messages.findMany({
    where: and(
      eq(messages.receiverId, userId),
      eq(messages.isRead, false)
    ),
    orderBy: desc(messages.createdAt),
  });
}

export async function findConversation(userId1: number, userId2: number) {
  return getDb().query.messages.findMany({
    where: or(
      and(eq(messages.senderId, userId1), eq(messages.receiverId, userId2)),
      and(eq(messages.senderId, userId2), eq(messages.receiverId, userId1))
    ),
    orderBy: messages.createdAt,
  });
}

export async function sendMessage(data: {
  senderId: number;
  receiverId: number;
  subject?: string;
  content: string;
  parentId?: number;
}) {
  const [{ id }] = await getDb()
    .insert(messages)
    .values(data)
    .$returningId();
  return id;
}

export async function markMessageAsRead(id: number) {
  await getDb()
    .update(messages)
    .set({ isRead: true })
    .where(eq(messages.id, id));
}

export async function deleteMessage(id: number) {
  await getDb().delete(messages).where(eq(messages.id, id));
}

export async function getUnreadCount(userId: number) {
  const unread = await findUnreadMessages(userId);
  return unread.length;
}
