/* eslint-disable no-console */
import { Users } from "@/server/collections/users/collection";
import { updateUser } from "@/server/collections/users/mutations";
import { computeContextFromUser } from "@/server/vulcan-lib/apollo-server/context";

/**
 * Approves members who signed up before `autoApproveNewUsers` was turned on,
 * so their first posts and comments aren't held either. Approval goes through
 * the normal update, which publishes anything they're waiting on. Members who
 * are deleted or banned are left alone.
 *
 * Dry run by default (lists who would be approved); pass `{ execute: true }` to write.
 *
 * Usage: npm run repl -- prod lw packages/lesswrong/scripts/approveSeedsUnreviewedMembers.ts "approveSeedsUnreviewedMembers({ execute: true })"
 */
export async function approveSeedsUnreviewedMembers({ execute = false, adminUsername = "taylortest" }: {
  execute?: boolean,
  adminUsername?: string,
} = {}) {
  const admin = await Users.findOne({ username: adminUsername });
  if (!admin?.isAdmin) throw new Error(`${adminUsername} is not an admin account`);
  const context = await computeContextFromUser({ user: admin, isSSR: false });
  console.log(execute ? "EXECUTING" : "DRY RUN");

  const now = new Date();
  const members = (await Users.find({ reviewedByUserId: null, deleted: { $ne: true } }).fetch())
    .filter(member => !member.banned || member.banned < now);

  for (const member of members) {
    const summary = `${member.username} (${member.displayName}), joined ${member.createdAt.toISOString().slice(0, 10)}, ${member.postCount} posts, ${member.commentCount} comments`;
    if (!execute) {
      console.log(`would approve ${summary}`);
      continue;
    }
    await updateUser({ selector: { _id: member._id }, data: { reviewedByUserId: admin._id, reviewedAt: now } }, context);
    console.log(`approved ${summary}`);
  }
  console.log(`${execute ? "Approved" : "Would approve"} ${members.length}`);
}

export default approveSeedsUnreviewedMembers;
