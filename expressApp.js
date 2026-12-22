import express from "express";

const app = express();
const PORT = 4500;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

let rooms = [
  {
    id: 1,
    name: "Cozy Standard",
    type: "Standard",
    view: "City View",
    pricePerNight: 2500,
    roomsLeft: 6,
  },
  {
    id: 2,
    name: "Royal Deluxe",
    type: "Deluxe",
    view: "Sea View",
    pricePerNight: 4500,
    roomsLeft: 0,
  },
  {
    id: 3,
    name: "Garden Standard",
    type: "Standard",
    view: "Garden View",
    pricePerNight: 2800,
    roomsLeft: 4,
  },
];

app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to Grand Horizon Hotel</h1><p>Book your stay with us!</p>");
});

app.get("/facilities", (req, res) => {
  res.status(200).send(`
    <h1>Grand Horizon Hotel - Facilities</h1>
    <p>Check-in: 12:00 PM | Check-out: 11:00 AM</p>
    <ul>
      <li>Free Wi-Fi</li>
      <li>Swimming Pool</li>
      <li>24/7 Room Service</li>
      <li>Free Parking</li>
    </ul>
  `);
});

app.get("/rooms", (req, res) => {
  res.status(200).json(rooms);
});

app.get("/rooms/available", (req, res) => {
  const available = rooms.filter((r) => r.roomsLeft > 0);
  res.status(200).json(available);
});

app.get("/rooms/:id", (req, res) => {
  const id = Number(req.params.id);
  const room = rooms.find((r) => r.id === id);

  if (!room) {
    return res.status(404).json({ message: "Room not found" });
  }
  res.status(200).json(room);
});

app.post("/rooms", (req, res) => {
  const { id, name, type, view, pricePerNight, roomsLeft } = req.body;

  if (
    id === undefined ||
    !name ||
    !type ||
    !view ||
    pricePerNight === undefined ||
    roomsLeft === undefined ||
    typeof pricePerNight !== "number" ||
    pricePerNight <= 0
  ) {
    return res.status(400).json({ message: "Missing fields or invalid pricePerNight" });
  }

  const exists = rooms.find((r) => r.id === id);
  if (exists) {
    return res.status(409).json({ message: "Room with this id already exists" });
  }

  const newRoom = { id, name, type, view, pricePerNight, roomsLeft };
  rooms.push(newRoom);

  res.status(201).json({ message: "Room added successfully", room: newRoom });
});

app.put("/rooms/:id", (req, res) => {
  const id = Number(req.params.id);
  const room = rooms.find((r) => r.id === id);

  if (!room) {
    return res.status(404).json({ message: "Room not found" });
  }

  const { name, type, view, pricePerNight, roomsLeft } = req.body;
  if (name !== undefined) room.name = name;
  if (type !== undefined) room.type = type;
  if (view !== undefined) room.view = view;
  if (pricePerNight !== undefined) room.pricePerNight = pricePerNight;
  if (roomsLeft !== undefined) room.roomsLeft = roomsLeft;

  res.status(200).json({ message: "Room updated successfully", room });
});

app.delete("/rooms/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = rooms.findIndex((r) => r.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Room not found" });
  }

  rooms.splice(index, 1);
  res.status(200).json({ message: "Room deleted successfully" });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  res.status(500).json({ message: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});