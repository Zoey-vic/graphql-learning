# Node GraphQL Backend Demo

This demo builds a small GraphQL backend with:

- `User`
- `Order`
- nested `Address`
- array field `items`
- schema-first SDL in `schema.graphqls` and `query.graphqls`

## Run

```bash
npm install
npm start
```

Open:

`http://localhost:4000/graphql`

## Files

- `schema.graphql`: GraphQL schema using `type`, `input`
- `query.graphqls`: `Query`, and `Mutation`
- `server.js`: Express server plus root resolvers

## Example Query

```graphql
query GetUsersWithOrders {
  users {
    id
    name
    email
    address {
      city
      country
    }
    orders {
      id
      total
      status
      items
    }
  }
}
```

```graphql
mutation CreateUser {
  createUser(
    input: {
      name: "Carol"
      email: "carol@example.com"
      city: "Seattle"
      country: "USA"
    }
  ) {
    id
    name
    email
    address {
      city
      country
    }
  }
}
```
