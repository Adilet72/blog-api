import express from "express";
import bodyParser from "body-parser";
import cors from "cors";  // ← добавили
import postRoutes from "./routes/postRoutes.js";

const app = express();
app.use(bodyParser.json());
app.use(cors()); // ← разрешаем CORS по умолчанию

// маршруты
app.use("/api/posts", postRoutes);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 API running at http://localhost:${PORT}`);
});
