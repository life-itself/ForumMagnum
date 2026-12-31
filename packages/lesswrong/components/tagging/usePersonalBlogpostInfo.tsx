import React from "react";
import { useForumType } from "@/components/hooks/useForumType";
import { siteNameWithArticleSetting } from "@/lib/instanceSettings";

export const usePersonalBlogpostInfo = () => {
  const { forumType } = useForumType();
  const siteName = siteNameWithArticleSetting.get(forumType);
  return {
    name: "Personal Blog",
    tooltip: <div>
      <p><b>Personal Blogposts</b> are posts that don't fit {siteName}'s Frontpage Guidelines. They get less visibility by default. The frontpage guidelines are:</p>
      <ul>
        <li><em>Timelessness</em>. Will people still care about this in 5 years?</li>
        <li><em>Avoid political topics</em>. They're important to discuss sometimes, but we try to avoid it on {siteName}.</li>
        <li><em>General Appeal</em>. Is this a niche post that only a small fraction of users will care about?</li>
      </ul>
    </div>
  };
};
