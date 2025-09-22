Memory Bank API 🧠
A unique test API for storing and retrieving personal memories and life experiences. Perfect for testing applications that need realistic, relatable data beyond the typical weather/todo examples.

Features
Full CRUD operations for personal memories
Rich filtering by category, emotion, tags, and search terms
Statistics endpoint for memory analytics
Random memory endpoint for discovery features
Pagination support for large datasets
No database required - uses JSON file storage
Free to deploy on Vercel
API Endpoints
Core Memory Operations
GET /api/memories - Get all memories (with filtering & pagination)
GET /api/memories/:id - Get specific memory
POST /api/memories - Create new memory
PUT /api/memories/:id - Update existing memory
DELETE /api/memories/:id - Delete memory
Additional Features
GET /api/stats - Get memory statistics
GET /api/random - Get random memory
GET /health - Health check endpoint
Memory Data Structure
json
{
  "id": 1,
  "title": "First Day at New Job",
  "description": "Started my dream job as a software developer...",
  "category": "career",
  "emotion": "excited",
  "date": "2024-03-15",
  "tags": ["work", "milestone", "new-beginning"],
  "location": "San Francisco, CA",
  "people": ["Sarah (manager)", "Mike (teammate)"],
  "createdAt": "2024-03-15T18:30:00Z"
}
Quick Start
Option 1: Deploy to Vercel (Recommended - Free)
Fork/Download the files:
index.js (main server file)
package.json (dependencies)
vercel.json (deployment config)
Deploy to Vercel:
bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy (from project directory)
   vercel
Your API is live! Vercel will give you a URL like:
   https://your-app-name.vercel.app
Option 2: Run Locally
Install dependencies:
bash
   npm install
Start the server:
bash
   npm start
   # or for development
   npm run dev
Access your API:
   http://localhost:3000
Sample API Calls
Get all memories with filtering
bash
GET /api/memories?category=adventure&emotion=excited&limit=5
Create a new memory
bash
POST /api/memories
Content-Type: application/json

{
  "title": "Learned to ride a bike",
  "description": "Finally conquered my fear and learned to ride!",
  "category": "personal-growth",
  "emotion": "accomplished",
  "tags": ["learning", "childhood", "bikes"],
  "location": "Local park"
}
Get memory statistics
bash
GET /api/stats
Response:

json
{
  "totalMemories": 15,
  "categoryCounts": {
    "adventure": 3,
    "career": 2,
    "family": 4
  },
  "emotionCounts": {
    "excited": 5,
    "grateful": 3,
    "accomplished": 2
  },
  "memoriesThisYear": 12,
  "memoriesThisMonth": 3
}
Categories & Emotions
Available Categories:
career - Work and professional milestones
family - Family moments and relationships
adventure - Travel, outdoor activities, exploration
personal-growth - Learning, self-improvement
human-connection - Meaningful interactions with others
social - Social gatherings, friendships
general - Default category
Available Emotions:
excited, grateful, accomplished, proud
touched, confident, happy, peaceful
neutral - Default emotion
Why This API?
Unlike typical test APIs that use weather or shopping data, the Memory Bank API provides:

Personally relatable data that feels real and meaningful
Rich, complex objects with multiple data types (strings, arrays, dates)
Natural filtering use cases (by emotion, category, time period)
Realistic user scenarios (journaling, life tracking, reflection apps)
Emotional dimension that many apps need to handle
Perfect For Testing:
Frontend frameworks (React, Vue, Angular)
Mobile app development (React Native, Flutter)
Search and filtering features
Pagination implementations
Data visualization (emotion trends, memory timelines)
CRUD operation practice
API integration tutorials
Cost: $0
Vercel: Free tier includes 100GB bandwidth
No database costs: Uses JSON file storage
No external dependencies: Everything included
Test Client
The included HTML test client (public/index.html) provides a full interface to test all endpoints with a beautiful, modern UI. Just open it in your browser after deployment!

Custom Data
Want different sample data? Just modify the getSampleMemories() function in index.js before deployment. The API will automatically initialize with your custom memories.

Security Note
This is designed as a test/development API. For production use, add:

Authentication/authorization
Input validation
Rate limiting
Database persistence
Error logging
Support
Questions? Issues? This API is designed to be simple and self-contained. Check the code comments for details, or use the test client to explore all endpoints!

Happy Testing! 🚀

# memory-bank-API
