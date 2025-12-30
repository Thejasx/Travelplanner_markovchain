//This is a Node.js backend server built using Express.js and MongoDB (via Mongoose). It serves as a backend for a travel planning application, handling user authentication, place/restaurant/hotel management, and user feedback.

const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
//express: A web framework for creating APIs.
//mongoose: An ODM (Object Data Modeling) library for MongoDB.
//cors: Enables Cross-Origin Resource Sharing to allow frontend requests.
const UserModel = require("./models/Users")
const UserPlace = require("./models/place")
const UserResto = require("./models/resto")
const UserAddHotel = require("./models/Hotel")
const UserFeedback =  require("./models/feedback")
const Booking = require("./models/package")

const multer = require("multer");
const path = require("path");
//multer: Middleware for handling file uploads (used for images).
//path: Built-in Node.js module to handle file paths

const session = require("express-session");
const MongoStore = require("connect-mongo");

const app = express()
app.use(cors())
app.use(express.json())



mongoose.connect("mongodb://127.0.0.1:27017/travelplanner")
.then(()=> console.log("Connected to MongoDB"))
.catch(err => console.log(err))


//Creates a new user in the Users collection.
app.post("/register",(req,res)=>{
    UserModel.create(req.body)
    .then(users => res.json(users))
    .catch(err=> res.json(err))
})

//user login.
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await UserModel.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        
        if (user.password !== password) {
            return res.status(401).json({ message: "Invalid password" });
        }

        
        const role = email === "travelp568@gmail.com" ? "admin" : "user";
        res.json({ message: "Login successful", role , user });
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
});


//Adds a new restaurant to the resto collection.
 app.post("/AddResto",(req,res)=>{
    UserResto.create(req.body)
    .then(resto => res.json(resto))
    .catch(err=> res.json(err))
 })

 //Adds a new hotel to the Hotel collection.
 app.post("/AddHotel",(req,res)=>{
    UserAddHotel.create(req.body)
    .then(AddHotel => res.json(AddHotel))
    .catch(err=> res.json(err))
 })

//Stores user feedback in the feedback collection.
 app.post("/AddFeedback",(req,res)=>{
    UserFeedback.create(req.body)
    .then(AddFeedback => res.json(AddFeedback))
    .catch(err=> res.json(err))
 })






//Fetching Data.Retrieves all feedback from the feedback collection.
 app.get("/ViewFeedback", (req, res) => {
    UserFeedback.find() 
        .then(feedback => {
            res.json(feedback); 
        })
        .catch(err => {
            res.status(500).json({ error: 'Failed to fetch feedback', message: err.message });
        });
});


//Retrieves all places from the place collection.
 app.get("/ViewPlace", (req, res) => {
    UserPlace.find() 
        .then(places => {
            res.json(places); 
        })
        .catch(err => {
            res.status(500).json({ error: 'Failed to fetch places', message: err.message });
        });
});

//Updates a place based on its locationId
app.get("/updateplace/:locationId", async (req, res) => {
    try {
        const { locationId } = req.params;
        const place = await UserPlace.findById(locationId);
        if (!place) return res.status(404).json({ message: "Place not found" });
        res.json(place);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch place", message: error.message });
    }
});
app.post("/updateplace/:locationId", async (req, res) => {
    try {
        const { locationId } = req.params;
        const updatedPlace = await UserPlace.findByIdAndUpdate(locationId, req.body, { new: true });
        if (!updatedPlace) return res.status(404).json({ message: "Place not found" });
        res.json({ message: "Place updated successfully", place: updatedPlace });
    } catch (error) {
        res.status(500).json({ error: "Failed to update place", message: error.message });
    }
});

//Deletes a place by its locationId.
app.delete("/delete_place/:locationId", async (req, res) => {
    try {
        const { locationId } = req.params;
        const deletedPlace = await UserPlace.findByIdAndDelete(locationId);

        if (!deletedPlace) {
            return res.status(404).json({ message: "Place not found" });
        }

        res.json({ message: "Place deleted successfully", place: deletedPlace });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete place", message: error.message });
    }
});


//Retrieves all restaurants from the resto collection.
app.get("/ViewRes", (req, res) => {
    UserResto.find() 
        .then(restos => {
            res.json(restos);
        })
        .catch(err => {
            res.status(500).json({ error: 'Failed to fetch Restaurant', message: err.message });
        });
});



//Updates a restaurant based on its RestoId.
app.get("/Restoupdate/:RestoId", async (req, res) => {
    try {
        const { RestoId } = req.params;
        const resto = await UserResto.findById(RestoId);
        if (!resto) return res.status(404).json({ message: "Restaurant not found" });
        res.json(resto);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch restaurant", message: error.message });
    }
});

app.post("/Restoupdate/:RestoId", async (req, res) => {
    try {
        const { RestoId } = req.params;
        const updatedResto = await UserResto.findByIdAndUpdate(RestoId, req.body, { new: true });
        if (!updatedResto) return res.status(404).json({ message: "Restaurant not found" });
        res.json({ message: "Restaurant updated successfully", resto: updatedResto });
    } catch (error) {
        res.status(500).json({ error: "Failed to update restaurant", message: error.message });
    }
});

//delete 
app.delete("/delete_resto/:RestoId", async (req, res) => {
    try {
        const { RestoId } = req.params;
        const deletedResto = await UserResto.findByIdAndDelete(RestoId);

        if (!deletedResto) {
            return res.status(404).json({ message: "Restaurant not found" }); // Updated message
        }

        res.json({ message: "Restaurant deleted successfully", resto: deletedResto }); // Renamed "place" to "resto"
    } catch (error) {
        res.status(500).json({ error: "Failed to delete restaurant", message: error.message }); // More specific error message
    }
});



//Retrieves all hotels from the Hotel collection.
app.get("/ViewHotel", (req, res) => {
    UserAddHotel.find() 
        .then(hotels => {
            res.json(hotels); 
        })
        .catch(err => {
            res.status(500).json({ error: 'Failed to fetch Restaurant', message: err.message });
        });
});

//Updates a hotel based on its HotelId.
app.get("/Hotelupdate/:HotelId", async (req, res) => {
    try {
        const { HotelId } = req.params;
        const Hotel = await UserAddHotel.findById(HotelId);
        if (!Hotel) return res.status(404).json({ message: "Hotel not found" });
        res.json(Hotel);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch Hotel", message: error.message });
    }
});

app.post("/Hotelupdate/:HotelId", async (req, res) => {
    try {
        const { HotelId } = req.params;
        const updatedHotel = await UserAddHotel.findByIdAndUpdate(HotelId, req.body, { new: true });
        if (!updatedHotel) return res.status(404).json({ message: "Hotel not found" });
        res.json({ message: "Hotel updated successfully", Hotel: updatedHotel });
    } catch (error) {
        res.status(500).json({ error: "Failed to update Hotel", message: error.message });
    }
});

//delete
app.delete("/delete_Hotel/:HotelId", async (req, res) => {
    try {
        const { HotelId } = req.params;
        const deletedHotel = await UserAddHotel.findByIdAndDelete(HotelId);

        if (!deletedHotel) {
            return res.status(404).json({ message: "Hotel not found" }); // Updated message
        }

        res.json({ message: "Hotel deleted successfully", resto: deletedResto }); // Renamed "place" to "resto"
    } catch (error) {
        res.status(500).json({ error: "Failed to delete Hotel", message: error.message }); // More specific error message
    }
});







app.get("/ViewHotel", (req, res) => {
    // Assuming 'UserPlace' is a Mongoose model
    UserAddHotel.find() // This will fetch all documents in the 'UserPlace' collection
        .then(Hotel => {
            res.json(Hotel); // Send the retrieved places as JSON response
        })
        .catch(err => {
            res.status(500).json({ error: 'Failed to fetch Restaurant', message: err.message });
        });
});



app.post("/RestoUpdate", (req, res) => {
    const { locationId } = req.body;

    // If locationId is not the _id field, make sure to adapt your logic
    UserResto.findOne({ _id: locationId })  // Change locationId to _id if it's Mongo's default
        .then(resto => {
            if (!resto) {
                return res.status(404).json({ message: "Resto not found" });
            }
            res.json({ message: "Successful", resto }); // Respond with place data
        })
        .catch(err => res.status(500).json(err));
});

app.post("/HotelUpdate", (req, res) => {
    const { locationId } = req.body;

    // If locationId is not the _id field, make sure to adapt your logic
    UserAddHotel.findOne({ _id: locationId })  // Change locationId to _id if it's Mongo's default
        .then(Hotel => {
            if (!Hotel) {
                return res.status(404).json({ message: "Hotel not found" });
            }
            res.json({ message: "Successful", Hotel }); // Respond with place data
        })
        .catch(err => res.status(500).json(err));
});


//File Upload for Places

// Configure multer to store the uploaded file in a specific folder
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, "uploads/"); // Save file in 'uploads' folder
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + path.extname(file.originalname)); // Add timestamp to filename
    }
  });
  
const upload = multer({ storage });

// Add a place route
app.post("/Addplace", upload.single("path"), (req, res) => {
// Handle form data
const { location, latitude, longitude, details, minbudget, maxbudget } = req.body;

// Get the uploaded file information
const path = req.file ? req.file.path : null; // If file is uploaded, use the path

// Create the place in the database
UserPlace.create({
    image: path, // Save the file path
    location,
    latitude: parseFloat(latitude), // Convert to float if needed
    longitude: parseFloat(longitude), // Convert to float if needed
    details,
    minbudget: parseFloat(minbudget), // Convert to float if needed
    maxbudget: parseFloat(maxbudget)  // Convert to float if needed
})
    .then((addplace) => res.json(addplace)) // Send the added place back
    .catch((err) => res.json(err)); // Send error if any
});

// Make sure you serve the static files (uploaded images) if needed
app.use("/uploads", express.static("uploads"));

//home
app.get("/userdash", (req, res) => {
    UserPlace.find() 
        .then(Place => {
            res.json(Place); 
        })
        .catch(err => {
            res.status(500).json({ error: 'Failed to fetch Restaurant', message: err.message });
        });
});

app.get("/viewpackage/:id", async (req, res) => {
    try {
      const locationId = req.params.id;  // Get the locationId from the URL
  
      // Find the location by its _id
      const location = await UserPlace.findById(locationId);
  
      if (!location) {
        return res.status(404).json({ message: "Location not found" });
      }
  
      // Fetch hotels and restaurants by the placeName or location
      const hotels = await UserAddHotel.find({ location: location.location });
      const restaurants = await UserResto.find({ location: location.location });
  
      // Combine location, hotels, restaurants, and session data into one response
      const locationDetails = {
        ...location.toObject(),  // Convert the location document to a plain object
        hotels,
        restaurants,
      };
      res.status(200).json(locationDetails);  // Send the combined data back to the client
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error" });
    }
  });
  
  app.post('/submitpackage', async (req, res) => {
    try {
      const { locationId, duration, companion, email, selectedRestaurants, selectedHotels } = req.body;
  
      // Validate required fields
      if (!locationId || !duration || !companion || !email) {
        return res.status(400).send('Missing required fields.');
      }
  
      const newBooking = new Booking({
        locationId,
        duration,
        companion,
        email,
        selectedRestaurants: selectedRestaurants || [],   // Ensure array or empty array
        selectedHotels: selectedHotels || []              // Ensure array or empty array
      });
  
      await newBooking.save();
      res.status(200).send('Booking saved successfully!');
    } catch (error) {
      console.error('Error saving the booking:', error);
      res.status(500).send('Error saving the booking.');
    }
  });
  

  app.get('/savedpackages', async (req, res) => {
    try {
      const savedPackages = await Booking.find();
  
      // Fetch restaurant and hotel names using IDs
      const formattedPackages = await Promise.all(savedPackages.map(async (pkg) => {
        // Fetch restaurant names
        const restaurantNames = await UserResto.find({ _id: { $in: pkg.selectedRestaurants } })
          .select('RestaurantName')
          .lean();
        
        const hotelNames = await UserAddHotel.find({ _id: { $in: pkg.selectedHotels } })
          .select('HotelName')
          .lean();
  
        return {
          _id: pkg._id,
          email: pkg.email,
          companion: pkg.companion,
          duration: pkg.duration,
          locationId: pkg.locationId,
          selectedRestaurants: restaurantNames.map(r => r.RestaurantName),
          selectedHotels: hotelNames.map(h => h.HotelName)
        };
      }));
  
      res.json(formattedPackages);
    } catch (error) {
      console.error("Error fetching saved packages:", error);
      res.status(500).json({ error: 'Error fetching saved packages' });
    }
  });
  

app.listen(3001,() => {
    console.log("server is running")
})