import express from 'express'

const app = express();

app.get('/', (req, res) => {
    res.send('welcome to subscription tracker api!');
})

app.listen(3000 , ()=> {
     console.log('Server started on port 3000 on http://localhost:3000');
});

export default app;

