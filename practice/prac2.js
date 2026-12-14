import express from "express";

const app = express();
app.use(express.json());

const bills = new Map();
let nextId = 1;

app.post("/bills", (req, res) => {
  const { vendor, amount } = req.body;
  if (typeof vendor !== "string" || typeof amount !== "number" || amount <= 0) {
    res
      .status(404)
      .json({ error: "vendor(text) and amount(positive value) is required" });
  }
  const bill = {
    id: nextId++,
    vendor,
    amount,
    createdAt: new Date().toISOString(),
  };
  bills.set(bill.id, bill);
  res.status(201).json(bill);
});

app.get("/bills/:id", (req, res) => {
  const bill = bills.get(Number(req.params.id));
  if (!bill) return res.status(404).json({ error: "bill not found" });
  res.status(200).json(bill);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "something went wrong!" });
});

app.listen(3000, () => console.log("server started at port 3000"));
