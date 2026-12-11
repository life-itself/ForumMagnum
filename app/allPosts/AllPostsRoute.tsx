"use client";
import React, { useCallback } from 'react';
import AllPostsPage from '@/components/posts/AllPostsPage';
import { normalizeAllPostsQuery } from '@/components/posts/allPostsQueryParams';
import { useCurrentUser } from '@/components/common/withUser';
import { QueryNormalizerContext } from '@/lib/reactRouterWrapper';
import { useForumType } from '@/components/hooks/useForumType';

const AllPostsRoute = () => {
  const currentUser = useCurrentUser();
  const { forumType } = useForumType();
  const normalizeQuery = useCallback(
    (query: Record<string, unknown>) => normalizeAllPostsQuery(query, currentUser, forumType),
    [currentUser, forumType],
  );

  return <QueryNormalizerContext.Provider value={normalizeQuery}>
    <AllPostsPage />
  </QueryNormalizerContext.Provider>;
};

export default AllPostsRoute;
