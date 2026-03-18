import { useState } from "react";
import { useQuery } from "@apollo/client";
import { GET_USERS_WITH_POSTS } from "./graphql/queries";

const USERS_PER_PAGE = 5;
const POSTS_PER_USER = 2;

export default function App() {
  const [page, setPage] = useState(1);

  const { data, loading, error } = useQuery(GET_USERS_WITH_POSTS, {
    variables: {
      page,
      limit: USERS_PER_PAGE,
      postLimit: POSTS_PER_USER,
    },
    notifyOnNetworkStatusChange: true,
  });

  const users = data?.users?.data ?? [];
  const canGoPrevious = page > 1;
  const canGoNext = users.length === USERS_PER_PAGE;

  return (
    <main className="page">
      <section className="panel">
        <p className="eyebrow">React + Apollo Client</p>
        <h1>GraphQL with Apollo hooks</h1>
        <p className="intro">
          Apollo Client keeps the React code focused on loading, error, and data
          states while handling GraphQL request details for us.
        </p>

        <div className="pagination-bar">
          <button
            type="button"
            onClick={() => setPage((currentPage) => currentPage - 1)}
            disabled={!canGoPrevious || loading}
          >
            Previous
          </button>
          <span>Page {page}</span>
          <button
            type="button"
            onClick={() => setPage((currentPage) => currentPage + 1)}
            disabled={!canGoNext || loading}
          >
            Next
          </button>
        </div>

        {loading ? <p>Loading users...</p> : null}
        {error ? <p className="error">{error.message}</p> : null}

        {!loading && !error ? (
          <div className="user-list">
            {users.map((user) => (
              <article className="user-card" key={user.id}>
                <h2>
                  {user.name} <span>@{user.username}</span>
                </h2>
                <ul>
                  {user.posts.data.map((post) => (
                    <li key={post.id}>{post.title}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
}
