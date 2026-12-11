/* eslint-disable no-console */
import { Posts } from "@/server/collections/posts/collection";
import { Users } from "@/server/collections/users/collection";
import { updatePost } from "@/server/collections/posts/mutations";
import { computeContextFromUser } from "@/server/vulcan-lib/apollo-server/context";
import { adminAccountSetting } from "@/lib/instanceSettings";

/**
 * Marks published posts that are already on the Frontpage, but have no
 * reviewer, as reviewed by the admin account, so they leave the moderation
 * sidebar's "new posts" list. On 2026-12-08, 62 of Rufus's migrated posts lost
 * their reviewer this way. Posts by members who aren't approved are left alone.
 *
 * Dry run by default (lists the posts); pass `{ execute: true }` to write.
 *
 * Usage: npm run repl -- prod lw packages/lesswrong/scripts/markSeedsFrontpagedPostsReviewed.ts "markSeedsFrontpagedPostsReviewed({ execute: true })"
 */
export async function markSeedsFrontpagedPostsReviewed({ execute = false }: { execute?: boolean } = {}) {
  const adminAccountId = adminAccountSetting.get("LessWrong")?._id;
  if (!adminAccountId) throw new Error("The adminAccount setting is missing");
  const admin = await Users.findOne({ _id: adminAccountId });
  if (!admin?.isAdmin) throw new Error(`The admin account ${adminAccountId} isn't an admin`);
  const context = await computeContextFromUser({ user: admin, isSSR: false });
  console.log(execute ? "EXECUTING" : "DRY RUN");

  const posts = await Posts.find({
    reviewedByUserId: null,
    frontpageDate: { $ne: null },
    draft: false,
    deletedDraft: false,
    authorIsUnreviewed: false,
  }, { sort: { postedAt: 1 } }).fetch();

  for (const post of posts) {
    const summary = `${post._id} ${post.postedAt.toISOString().slice(0, 10)} "${post.title}"`;
    if (!execute) {
      console.log(`would mark reviewed ${summary}`);
      continue;
    }
    await updatePost({ selector: { _id: post._id }, data: { reviewedByUserId: adminAccountId } }, context);
    console.log(`marked reviewed ${summary}`);
  }
  console.log(`${execute ? "Marked" : "Would mark"} ${posts.length}`);
}

export default markSeedsFrontpagedPostsReviewed;
