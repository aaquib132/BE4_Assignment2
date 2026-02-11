const { trusted } = require('mongoose')
const { initializeDatabase } = require('./db/db.connect')
const Recipe = require('./models/recipe.models')
initializeDatabase()
require('dotenv').config()
const express = require('express')
const app = express()
app.use(express.json())

const createRecipeData = async (newRecipe) => {
    try {
        const newData = new Recipe(newRecipe)
        const saveData = await newData.save()
        return saveData
    } catch (error) {
        throw error
    }
}

app.post("/recipe", async (req, res) => {
    try {
        const newRecipe = await createRecipeData(req.body)
        res.status(201).json({message: "Data Created Successfully!",recipe: newRecipe} )
    } catch (error) {
        res.status(500).json({error: "Failed to create recipe data"})
    }
})

// 6. Create an API to get all the recipes in the database as a response. Make sure to handle errors properly.

const findAllRecipe = async () => {
    try {
        const allRecipe = await Recipe.find()
        return allRecipe
    } catch (error) {
        throw error
    }
}

app.get("/recipe", async (req,res) => {
    try {
        const data = await findAllRecipe()
        if(data.length != 0){
            res.json(data)
        }else{
            res.status(404).json({error: "Recipe Not Found"})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch Recipe"})
    }
})

// 7. Create an API to get a recipe's details by its title. Make sure to handle errors properly.

const findRecipeByTitle = async (recipeTitle) => {
    try {
        const allRecipe = await Recipe.findOne({title: recipeTitle})
        return allRecipe
    } catch (error) {
        throw error
    }
}

app.get("/recipe/:title", async (req,res) => {
    try {
        const data = await findRecipeByTitle(req.params.title)
        if(data){
            res.json(data)
        }else{
            res.status(404).json({error: "Recipe Not Found"})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch Recipe"})
    }
})

// 8. Create an API to get details of all the recipes by an author. Make sure to handle errors properly.

const findRecipeByAuthor = async (recipeAuthor) => {
    try {
        const allRecipe = await Recipe.findOne({author: recipeAuthor})
        return allRecipe
    } catch (error) {
        throw error
    }
}

app.get("/recipe/author/:authorName", async (req,res) => {
    try {
        const data = await findRecipeByAuthor(req.params.authorName)
        if(data){
            res.json(data)
        }else{
            res.status(404).json({error: "Recipe Not Found"})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch Recipe"})
    }
})

// 9. Create an API to get all the recipes that are of "Easy" difficulty level.

const findRecipeByDifficulty = async (recipeDifficulty) => {
    try {
        const allRecipe = await Recipe.find({difficulty: recipeDifficulty})
        return allRecipe
    } catch (error) {
        throw error
    }
}

app.get("/recipe/difficulty/:difficultyLevel", async (req,res) => {
    try {
        const data = await findRecipeByDifficulty(req.params.difficultyLevel)
        if(data.length != 0){
            res.json(data)
        }else{
            res.status(404).json({error: "Recipe Not Found"})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch Recipe"})
    }
})

// 10. Create an API to update a recipe's difficulty level with the help of its id. Update the difficulty of "Spaghetti Carbonara" from "Intermediate" to "Easy". Send an error message "Recipe not found" if the recipe is not found. Make sure to handle errors properly.

const updateRecipeById = async (recipeId, dataToUpdate) => {
    try {
        const updateData = await Recipe.findByIdAndUpdate(recipeId, dataToUpdate, {new: true})
        return updateData
    } catch (error) {
        throw error
    }
}

app.post("/recipe/:id", async (req,res) => {
    try {
        const data = await updateRecipeById(req.params.id, req.body)
        if(data){
            res.status(201).json({message: "Recipe Updated Successfully!", updateData: data})
        }else{
            res.status(404).json({error: "Recipe Not Found"})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to Update Recipe"})
    }
})

// 11. Create an API to update a recipe's prep time and cook time with the help of its title. Update the details of the recipe "Chicken Tikka Masala". Send an error message "Recipe not found" if the recipe is not found. Make sure to handle errors properly. Updated recipe data: { "prepTime": 40, "cookTime": 45 }

const updateRecipeByTitle = async (recipeTitle, dataToUpdate) => {
    try {
        const updateData = await Recipe.findOneAndUpdate({title: recipeTitle}, dataToUpdate, {new: true})
        return updateData
    } catch (error) {
        throw error
    }
}

app.post("/recipe/title/:title", async (req,res) => {
    try {
        const data = await updateRecipeByTitle(req.params.title, req.body)
        if(data){
            res.status(201).json({message: "Recipe Updated Successfully!", updareData: data})
        }else{
            res.status(404).json({error: "Recipe Not Found"})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to Update Recipe"})
    }
})

// 12. Create an API to delete a recipe with the help of a recipe id. Send an error message "Recipe not found" if the recipe does not exist. Make sure to handle errors properly.

const deleteRecipeById = async (recipeId) => {
    try {
        const deleteData = await Recipe.findByIdAndDelete(recipeId)
        return deleteData
    } catch (error) {
        throw error
    }
}

app.delete("/recipe/:id", async (req,res) => {
    try {
        const data = await deleteRecipeById(req.params.id)
        if(data){
            res.status(201).json({message: "Recipe Deleted Successfully!", deletedData: data})
        }else{
            res.status(404).json({error: "Recipe Not Found"})
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch Recipe"})
    }
})

const PORT = process.env.PORT


app.listen(PORT, () => console.log(`Server is runnibg on port ${PORT}!`))