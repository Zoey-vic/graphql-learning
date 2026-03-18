import React, { useEffect, useState } from "react";

const UserListFetch = () => {
  const [user, setUser] = useState([]);
  const [page, setPage] = useState(1);

  const query = `
query GetUserWithPosts($userOptions: PageQueryOptions, $postsOptions: PageQueryOptions) {
  users(options: $userOptions) {
    data {
      id
      name
      email
      posts(options: $postsOptions) {
        data {
          id 
          title
          body
        }
      }
    }
  }
}
  `;
  const variables = {
    userOptions: {
      paginate: {
        page: page,
        limit: 2,
      },
    },
    postsOptions: {
      paginate: {
        page: page,
        limit: 2,
      },
    },
  };

  const url = "https://graphqlzero.almansi.me/api";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query,
            variables,
          }),
        });
        const data = await response.json();
        console.log(data);
        setUser(data.data.users.data);
      } catch (e) {
        console.log(e);
      }
    };
    fetchData();
  }, [page]);

  return (
    <div>
      <h1>Users</h1>

      <ul>
        {user.map((user) => (
          <li key={user.id}>
            <p>{`name: ${user.name}`}</p>
            <p>{`email: ${user.email}`}</p>
            <p>{"posts:"}</p>

            <ul>
              {user.posts.data.map((post) => (
                <li key={post.id}>
                  <strong>{post.title}</strong>
                  <p>{post.body}</p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Prev
      </button>

      <button onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
};

export default UserListFetch;
