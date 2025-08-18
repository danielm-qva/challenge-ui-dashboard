import {createServer} from "node:http";
import next from "next";
import {Server} from "socket.io";

const dev = process.env.NODE_ENV !== "production";
const baseUrl = process.env.HOSTNAME || "https://api-challenge.dofleini.com";

console.log(baseUrl);

const hostname = "localhost";
const port = 3000;

const app = next({dev, hostname, port});
const handler = app.getRequestHandler();

app.prepare().then(() => {
    const httpServer = createServer(handler);
    const io = new Server(httpServer, {
        cors: {
            origin: "*", // o limita a tu frontend
        },
    });

    io.on("connection", (socket) => {
        console.log("a user connected", socket.id);

        socket.on("params-dynamic", ({from, to}) => {
            console.log("params-dynamic", from, to);
        });

        const fetchData = async () => {
            try {
                const response = await fetch(`${baseUrl}/air-quality/summary`);
                const data = await response.json();
                socket.emit("data-update", data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchData().then();
       setInterval(fetchData, 60 * 1000);
    });

    // setInterval(async () => {
    //     try {
    //         const response = await fetch(`${baseUrl}/air-quality/summary?from=2004-08-10&to=2004-08-17`);
    //         const data = await response.json();
    //         io.emit("data-update", data);
    //         console.log("data enviada a clientes");
    //     } catch (err) {
    //         console.error("Error obteniendo datos externos:", err);
    //     }
    // }, 60 * 150);

    httpServer
        .once("error", (err) => {
            console.error(err);
            process.exit(1);
        })
        .listen(port, () => {
            console.log(`> Ready on http://${hostname}:${port}`);
        });
});
