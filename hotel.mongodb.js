use hotelDB

db.rooms.insertMany([
    { id: 1, name: "Cozy Standard", type: "Standard", view: "City View", pricePerNight: 2500, roomsLeft: 6 },
    { id: 2, name: "Royal Deluxe", type: "Deluxe", view: "Sea View", pricePerNight: 4500, roomsLeft: 0 },
    { id: 3, name: "Garden Standard", type: "Standard", view: "Garden View", pricePerNight: 2800, roomsLeft: 4 },
    { id: 4, name: "Ocean Deluxe", type: "Deluxe", view: "Sea View", pricePerNight: 5200, roomsLeft: 2 },
    { id: 5, name: "Presidential Suite", type: "Suite", view: "City View", pricePerNight: 9000, roomsLeft: 1 },
    { id: 6, name: "Family Suite", type: "Suite", view: "Garden View", pricePerNight: 7500, roomsLeft: 0 }
]);

db.rooms.insertOne({
    id: 7,
    name: "Budget Single",
    type: "Standard",
    view: "City View",
    pricePerNight: 1800,
    roomsLeft: 10
});

db.rooms.find({ type: "Standard" });

db.rooms.find(
    { pricePerNight: { $gte: 2500, $lte: 5000 } },
    { _id: 0, name: 1, pricePerNight: 1 }
);

db.rooms.find({
    type: { $in: ["Deluxe", "Suite"] },
    roomsLeft: { $gte: 1 }
}).sort({ pricePerNight: -1 });

db.rooms.updateMany(
    { type: "Suite" },
    { $inc: { pricePerNight: 500 } }
);

db.rooms.updateOne(
    { id: 3 },
    { $addToSet: { amenities: "free-breakfast" } }
);

db.rooms.bulkWrite([
    {
        insertOne: {
            document: {
                id: 8,
                name: "Executive Deluxe",
                type: "Deluxe",
                view: "City View",
                pricePerNight: 4900,
                roomsLeft: 3
            }
        }
    },
    {
        updateOne: {
            filter: { id: 1 },
            update: { $inc: { roomsLeft: -1 } }
        }
    },
    {
        updateOne: {
            filter: { id: 40 },
            update: { $set: { pricePerNight: 3200 } },
            upsert: true
        }
    },
    {
        deleteMany: {
            filter: { roomsLeft: 0 }
        }
    }
]);

