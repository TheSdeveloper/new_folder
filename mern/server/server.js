import 'dotenv/config';
import express from "express";
import cors from "cors";
import records from "./routes/record.js";

console.log('Environment variables:', process.env.ATLAS_URI);
console.log('PORT:', process.env.PORT);

const PORT = process.env.PORT || 5050;
const app = express();

app.use(cors());
app.use(express.json());
app.use("/record", records);

// Start the express server
app.listen(PORT, () => {
  console.log(`server listening on port ${PORT}`);
});
