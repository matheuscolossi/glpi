import "dotenv/config";

import app from "./app.js";

const port = process.env.PORT || 3333;

app.listen(port, () => {
  console.log(`Cham API rodando na porta ${port}`);
});
