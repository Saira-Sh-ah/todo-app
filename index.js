import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
import express from "express";
import "dotenv/config";
import mongoose from "mongoose"


const PORT = 3000;
//creating server (instatiate app )
const app = express(); //app is variable

const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        default: "",
        trim: true,
    },
    date: {
        type: Date,
        default: Date.now,
    },
});
const Todo = mongoose.model("Todo", todoSchema);
//config ejs! here
app.set("view engine", "ejs");
//config public asset (e.g css)
// Serve static files from public folder
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));



// const todos =[
//     {
//         _id:1,
//         title: "Some toodo",
//         discription:"some discription",
//         date: new Date().toLocaleString(),
//     },
//     {
//         _id:2,
//         title: "Some toodo",
//         discription:"some discription", 
//         date: new Date().toLocaleString(),
//     },
//     {
//         _id:3,
//         title: "Some toodo",
//         discription:"some discription",
//         date: new Date().toLocaleString(),
//     },
//     {
//         _id:4,
//         title: "Some toodo",
//         discription:"some discription",
//         date: new Date().toLocaleString(),
//     }
// ];
// // // api endpoints
// app.get("/", (req, res) => {
//   res.render("home", { todos });
// });
//(api)======== endpoint
// app.post("/todo/:id", (req, res) => {
//   // console.log(req.params.id);
//   // console.log(req.body)

//   const todo = todos.find((t) => t._id === req.params.id);

//   todo.title = req.body.title?.trim();
//   todo.description = req.body.description?.trim();

//   res.redirect("/");
// });

// app.delete("/todo/:id", (req, res) => {
//   console.log(req.params.id);
//   const index = todos.findIndex((todo) => todo._id === req.params.id);

//   if (index !== -1) {
//     todos.splice(index, 1);
//   }
//   res.status(200).json({ success: true });
// });
// app.get("/", async (req, res) => {
//   // const makeTodo = {title: "I am todo", description: "I am description"}
//   // await Todo.create(makeTodo);
//   const todos = await Todo.find();
//   res.render("home", {todos})
// })

//Methods: GET, PUT, POST, PATCH, DELETE
// here get is a function have 2 prarameter, have 
// route and call back function

//"/", "/users" is route!
// mean when on / than alwas show res.send("<h1> Hello, World </h1>");
// 1. Read All

//api endpoint!

//here we are creatng a todo! and when created get response todo created
app.get("/create", async (req, res) => {
    const todo = {
        title: "My First Todo",
        description: "This is a test todo"
    };
    await Todo.create(todo);
    res.send("Todo created!");

});
//mean when find than render on screen
app.get("/", async (req, res) => {
    // res.send("<h1> Hello, World </h1>");
    const todos = await Todo.find();
    res.render("index", { todos });// mean gve index and array of objects (metadata)
});

// 2. Create
app.post("/todo", async (req, res) => {
    try{
    const { title, description } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).send("Title is required");
        }

        const todo = await Todo.create({
            title: title.trim(),
            description: description?.trim()
        });
    console.log("Todo Saved!", todo);
    res.redirect("/");
}
catch(err){
    console.error("Error saving todo:", err);
        res.status(500).send("Could not save todo");
}
});

//update todo
app.post("/todo/:id", async (req, res) => {
    try {
        await Todo.findByIdAndUpdate(req.params.id, {// method findByIdAndUpdate of mongoose!
            title: req.body.title?.trim(),
            description: req.body.description?.trim(),
        });
        res.redirect("/");
    }
    catch (err) {
        console.error(err);
        res.status(500).send("Error updating todo");
    }
});
// Delete Todo
app.delete("/todo/:id", async (req, res) => {
    try {
        await Todo.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false });
    }
});

    mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log("connected to datbase! :) hAPPY!");
        app.listen(PORT, () => console.log(`Server is running at: http://localhost:${PORT}`));

    })
.catch((e) => console.error(`${e}: error while connecting to database`));

