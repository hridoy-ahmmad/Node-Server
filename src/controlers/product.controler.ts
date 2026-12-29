import type { IncomingMessage, ServerResponse } from "http";

const productHandler = (req: IncomingMessage, res: ServerResponse) => {
  const products = [
    {
      Id: 1,
      Name: "Mobile",
      Price: 20,
    },
    {
      Id: 2,
      Name: "Mobile",
      Price: 30,
    },
    {
      Id: 3,
      Name: "Mobile",
      Price: 40,
    },
  ];
  const url = req.url;
  const methode = req.method;
  if (url === "/products" && methode === "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Products Retrived",
        data: products,
      }),
    );
  }
};
export default productHandler;
