import { WebSocketServer } from "ws";
import http from "http";
import { createClient } from "redis";
import { v4 as uuidv4 } from "uuid";
import { parsePhoneNumberFromString } from "libphonenumber-js";
const server = http.createServer();
const wsServer = new WebSocketServer({ server });
const PORT = 8000;
const connections = {}; // uuid -> ws
const redis = createClient({ url: "redis://127.0.0.1:1453" });
await redis.connect();
async function sendUserList(ws,username) {
  const name = ws.username || username; // artık ws’den alıyoruz

  if (!name) return;

  const listKey = `userlist:${name}`;
  const list = await redis.lRange(listKey, 0, -1);
  const payload = list.map((i) => JSON.parse(i));
  ws.send(JSON.stringify({ type: "USERS_LIST", payload }));
}
function formatPhone(phone) {
  const phoneNumber = parsePhoneNumberFromString(phone, "TR");

  if (!phoneNumber || !phoneNumber.isValid()) {
    throw new Error("Invalid phone number");
  }

  return phoneNumber.number; // E.164 format
}

wsServer.on("connection", (ws) => {
  const uuid = uuidv4();
  connections[uuid] = ws;
  ws.isAlive = true;
  ws.on("message", async (msg) => {
    try {
      const data = JSON.parse(msg);
      const { type, payload ,username} = data;
      if (type === "LOGIN") {
        const { username, password } = payload;
        if (!username || !password) {
          ws.send(JSON.stringify({ type: "LOGIN_FAILED", message: "Username veya şifre eksik!" }));
          return;
        }

        const userKey = `user:${username}`;
        let user = await redis.hGetAll(userKey);

      
        if (user.password === password & user.username===username) {
          ws.username = username; 
          ws.send(JSON.stringify({ type: "LOGIN_SUCCESS", username:user.username, userId: user.userId }));
          await sendUserList(ws);
        } else {
          ws.send(JSON.stringify({ type: "LOGIN_FAILED", message: "Şifre hatalı!" }));
        }
        return;
      }

      const usernameFromWS = ws.username || username;
      if (!usernameFromWS) return; // login olmadan CRUD işlemi yok

      const listKey = `userlist:${usernameFromWS}`;

      if (type === "GET_USERS") {
     
        await sendUserList(ws);
      }

 if (type === "ADD_USER") {
  const user = payload[0];

  try {
    user.phone = formatPhone(user.phone);
  } catch (err) {
    ws.send(JSON.stringify({
      type: "ERROR",
      message: "Invalid phone number format"
    }));
    return;
  }

  await redis.rPush(listKey, JSON.stringify(user));
  await sendUserList(ws, username);
}

if (type === "UPDATE_USER") {
const listKey = `userlist:${usernameFromWS}`;
  const list = await redis.lRange(listKey, 0, -1);

  const index = list.findIndex(
    i => JSON.parse(i).id === payload[0].id
  );
  try {
    payload[0].phone = formatPhone(payload[0].phone);
  } catch {
    ws.send(JSON.stringify({
      type: "ERROR",
      message: "Invalid phone number"
    }));
    return;
  }
  if (index !== -1) {
    await redis.lSet(listKey, index, JSON.stringify(payload[0]));
  }

  await sendUserList(ws, username);
}
if (type === "LOGIN_RESTORE") {
  ws.username = username;
  await sendUserList(ws, username);
  return;
}



if (type === "DELETE_USER") {
  const list = await redis.lRange(listKey, 0, -1);

  const item = list.find(
    i => JSON.parse(i).id == payload[0].id
  );

  if (item) {
    await redis.lRem(listKey, 1, item);
  }

  await sendUserList(ws, usernameFromWS);
}


    } catch (err) {
      console.error("WS message error:", err);
    }
  });

  ws.on("close", () => {
    delete connections[uuid];
  });
});


server.listen(PORT, () => console.log(`WebSocket server running on port ${PORT}`));
