require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

const githubdata = {
  "login": "hiteshchoudhary",
  "id": 11613311,
  "avatar_url": "https://avatars.githubusercontent.com/u/11613311?v=4",
  "html_url": "https://github.com/hiteshchoudhary",
  "name": "Hitesh Choudhary",
  "bio": "I make coding videos on youtube and for courses. My youtube channel explains my work more. Check that out",
  "blog": "https://hitesh.ai",
  "location": "India",
  "twitter_username": "hiteshdotcom",
  "public_repos": 116,
  "public_gists": 5,
  "followers": 53397,
  "following": 0,
  "created_at": "2015-03-23T13:03:25Z",
  "updated_at": "2025-12-10T16:57:39Z"
}

app.get("/github", (req,res) => {
    res.json(githubdata)
})


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/twitter" , (req,res) => {
    res.send("SHivam MIshra awailable on the twittee")
})
app.get("/login" , (req,res) => { 
    res.send("Chai pe login ker diya code")
} )


app.get("/youtube" , (req,res) => { 
    res.send('<h1>Chai aur code </h1>')
} )
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
