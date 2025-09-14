const express = require('express')
const app = express()
const cookieParser = require('cookie-parser')

app.use(cookieParser('mysecretkey123'))

app.get('/', (req, res) => {
    var home = 'Home page'
    // const username = req.cookies.username
    const username = req.signedCookies.username         //after secret key 
    if (!username) {
        res.send(`${home} : no cookie found`)
    }
    res.send(`${home}: cokie is here ${username}`)
})

app.get('/set-cookie', (req, res) => {
    res.cookie('username', "Digvijay kumar",
        {
            maxAge: 900000,
            httpOnly: true,
            signed: true
        },
    )
    res.send('Cookie has been set')
})

app.get('/get-cookie', (req, res) => {
    const username = req.cookies.username
    if (!username) {
        res.send('not cookie set')
    } else {
        res.send(`cookie is :${username}`)
    }
})

app.get('/delete-cookie', (req, res) => {
    res.clearCookie('username')
    res.send('Cookie has been deleted.')
})
app.listen(3000, () => {
    console.log('server is on 3000');
})