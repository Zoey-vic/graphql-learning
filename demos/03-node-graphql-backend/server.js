import express from "express";
import { readFileSync } from "node:fs";
import { createHandler } from "graphql-http/lib/use/express";
import { buildSchema } from "graphql";

const users = [
  {
    id: "1",
    name: "Alice",
    email: "alice@example.com",
    address: {
      city: "Chicago",
      country: "USA",
    },
  },
  {
    id: "2",
    name: "Bob",
    email: "bob@example.com",
    address: {
      city: "Austin",
      country: "USA",
    },
  },
];

const orders = [
  {
    id: "101",
    userId: "1",
    total: 120.5,
    status: "PAID",
    items: ["Keyboard", "Mouse"],
  },
  {
    id: "102",
    userId: "1",
    total: 59.9,
    status: "SHIPPED",
    items: ["Notebook"],
  },
  {
    id: "103",
    userId: "2",
    total: 220,
    status: "PENDING",
    items: ["Monitor", "Cable"],
  },
];

function attachUserRelations(user) {
  return {
    ...user,
    orders: orders
      .filter((order) => order.userId === user.id)
      .map(attachOrderRelations),
  };
}

function attachOrderRelations(order) {
  return {
    ...order,
    user: users.find((user) => user.id === order.userId) ?? null,
  };
}

const schemaSource = [
  readFileSync(new URL("./schema.graphqls", import.meta.url), "utf8"),
  readFileSync(new URL("./query.graphqls", import.meta.url), "utf8"),
].join("\n\n");

const schema = buildSchema(schemaSource);

const rootValue = {
  users: () => users.map(attachUserRelations),
  user: ({ id }) => {
    const user = users.find((item) => item.id === id);
    return user ? attachUserRelations(user) : null;
  },
  orders: () => orders.map(attachOrderRelations),
  order: ({ id }) => {
    const order = orders.find((item) => item.id === id);
    return order ? attachOrderRelations(order) : null;
  },
  createUser: ({ input }) => {
    const newUser = {
      id: String(users.length + 1),
      name: input.name,
      email: input.email,
      address: {
        city: input.city,
        country: input.country,
      },
    };

    users.push(newUser);

    return attachUserRelations(newUser);
  },
};

const app = express();

app.use(
  "/graphql",
  createHandler({
    schema,
    rootValue,
    graphiql: true,
  }),
);

app.listen(4000, () => {
  console.log("GraphQL server running at http://localhost:4000/graphql");
});
