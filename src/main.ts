import express from 'express';
import { apiRouter } from './routes/api-router';
import { errorMiddleware } from './middlewares/error-middleware';

const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());
app.use('/api', apiRouter);
app.use(errorMiddleware);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});