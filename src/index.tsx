import { serve } from "@hono/node-server";
import { Hono } from "hono";
import products from "./data/products.js";
import { ok } from "assert";
import { basicAuth } from "hono/basic-auth";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.get("/api/v1/products", (c) => {
  return c.json({
    ok: true,
    message: products,
  });
});

app.get("/api/v1/products/:id", (c) => {
  const id = c.req.param("id");
  c.header("X-Message", "Products");
  const product = products.filter((product: any) => product.product_id === id);

  return c.json({
    ok: true,
    message: product,
  });
});

app.use(
  "/admin/*",
  basicAuth({
    username: "admin",
    password: "admin",
  })
);

const View = () => {
  return (
    <div>
      <h1>Admin page</h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Expedita,
        voluptatem.
      </p>

      <ul>
        {products?.map((product: any) => {
          <li>
            <h2>{product.name}</h2>
            <h2>{product.description}</h2>
            <h2>{product.price}</h2>
          </li>;
        })}
      </ul>
    </div>
  );
};

app.get("/admin/user", (c) => {
  return c.html(<View />);
});











serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
