import dns from "dns";
dns.setServers(['8.8.8.8']);
import app from "./src/app.js";

app.listen(3000,()=>{
    console.log(`Sandbox API server is running on port 3000`)
});
