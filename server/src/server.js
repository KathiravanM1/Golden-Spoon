import 'dotenv/config'
const [{ app }, { connectDatabase }] = await Promise.all([
  import('./app.js'),
  import('./contentStore.js'),
])

const port = Number(process.env.PORT || 4000)

void connectDatabase()
app.listen(port, () => {
  console.info(`Golden Spoon server listening on http://localhost:${port}`)
})
