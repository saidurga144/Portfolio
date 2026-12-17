import { createServer } from "vite"

const port = Number(process.env.PORT || 4173)
const server = await createServer({
  server: {
    host: "127.0.0.1",
    port,
    strictPort: false,
  },
})

await server.listen()
server.printUrls()

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, function () {
    void server.close().then(function () {
      process.exit(0)
    })
  })
}
