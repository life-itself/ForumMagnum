import { randomSecret } from "@/server/utils/randomSecret";
import { getRejectionIntroHtml, rejectionReasonsLeadHtml } from "@/lib/collections/moderationTemplates/rejectionIntro";

export function getRejectionMessage(rejectedContentLink: string, rejectedReason: string|null, context: ResolverContext) {
  // The supermod composer can send the entire message (with a possibly
  // hand-edited intro) rather than just the reasons; recognize it by the
  // "[content]" placeholder or the intro's opening line, and use it verbatim
  // with the link to the rejected content substituted for the placeholder.
  if (rejectedReason && (rejectedReason.includes('[content]') || rejectedReason.includes('Unfortunately, I rejected'))) {
    return rejectedReason.replace('[content]', rejectedContentLink);
  }
  let messageContents = getRejectionIntroHtml(context).replace('[content]', rejectedContentLink);
  if (rejectedReason) {
    messageContents += `${rejectionReasonsLeadHtml}
    <p>${rejectedReason}</p>`;
  }
  return messageContents;
}

export async function triggerReview(userId: string, context: ResolverContext, reason?: string) {
  const { Users } = context;
  // TODO: save the reason
  await  Users.rawUpdateOne({ _id: userId }, { $set: { needsReview: true } });
}

export function generateLinkSharingKey(): string {
  return randomSecret();
}
