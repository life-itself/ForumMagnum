import { brandThemeSetting, siteNameWithArticleSetting, type ForumTypeString } from "@/lib/instanceSettings";
import { combineUrls, getSiteUrl } from "@/lib/vulcan-lib/utils";

const lessWrongGuidanceHtml = `<p>LessWrong aims for particularly high quality (and somewhat oddly-specific) discussion quality. We get a lot of content from new users and sadly can't give detailed feedback on every piece we reject, but I generally recommend checking out our <a href="https://www.lesswrong.com/posts/LbbrnRvc9QwjJeics/new-user-s-guide-to-lesswrong">New User's Guide</a>, in particular the section on <a href="https://www.lesswrong.com/posts/LbbrnRvc9QwjJeics/new-user-s-guide-to-lesswrong#How_to_ensure_your_first_post_or_comment_is_well_received">how to ensure your content is approved</a>.</p>`;

function getBrandedGuidanceHtml(forum: ForumTypeString | ResolverContext): string {
  const siteName = siteNameWithArticleSetting.get(forum);
  const faqUrl = combineUrls(getSiteUrl(forum), "/faq");
  return `<p>${siteName} is a place for longer thinking, done in company. We get a lot of posts and comments from new members and can't give detailed feedback on each one we turn down, but our <a href="${faqUrl}">FAQ and ground rules</a> explain what helps a first post or comment get approved.</p>`;
}

/**
 * The opening of a rejection message, before the reasons. "[content]" stands
 * for a link to the rejected content.
 */
export function getRejectionIntroHtml(forum: ForumTypeString | ResolverContext): string {
  const guidanceHtml = brandThemeSetting.get(forum) ? getBrandedGuidanceHtml(forum) : lessWrongGuidanceHtml;
  return `
  <p>Unfortunately, I rejected your [content].</p>
  ${guidanceHtml}`;
}

export const rejectionReasonsLeadHtml = `<p>Your content didn't meet the bar for at least the following reason(s):</p>`;

/**
 * Standard intro shown read-only above the moderator-written rejection
 * reason, and prepended to the message the rejected user receives.
 */
export function getStandardRejectionIntroHtml(forum: ForumTypeString | ResolverContext): string {
  return `${getRejectionIntroHtml(forum)}
  ${rejectionReasonsLeadHtml}
`;
}

/** Appended to the rejection message when the moderator also disables the user's permissions */
export const disabledPermissionsRejectionHtml = `<p>I've also disabled your account's ability to post, comment, vote and send messages.</p>`;

/** One-line version, for the composer's collapsed intro */
export function getStandardRejectionIntroPlaintext(forum: ForumTypeString | ResolverContext): string {
  return getStandardRejectionIntroHtml(forum)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
