// Memory Bank API - Personal memories and experiences tracker
// Deploy on Vercel for free hosting

const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Data file path
const DATA_FILE = path.join(__dirname, 'data', 'memories.json');

// Ensure data directory exists
async function ensureDataDirectory() {
  const dataDir = path.dirname(DATA_FILE);
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

// Load memories from file
async function loadMemories() {
  try {
    await ensureDataDirectory();
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return sample data
    return getSampleMemories();
  }
}

// Save memories to file
async function saveMemories(memories) {
  await ensureDataDirectory();
  await fs.writeFile(DATA_FILE, JSON.stringify(memories, null, 2));
}

// Sample data
function getSampleMemories() {
  return [
    {
      id: 1,
      title: "First Day at New Job",
      description: "Started my dream job as a software developer. Everyone was so welcoming!",
      category: "career",
      emotion: "excited",
      date: "2024-03-15",
      tags: ["work", "milestone", "new-beginning"],
      location: "San Francisco, CA",
      people: ["Sarah (manager)", "Mike (teammate)"],
      createdAt: "2024-03-15T18:30:00Z"
    },
    {
      id: 2,
      title: "Grandmother's 90th Birthday",
      description: "Whole family gathered to celebrate grandma's milestone birthday. She told amazing stories from her youth.",
      category: "family",
      emotion: "grateful",
      date: "2024-02-28",
      tags: ["family", "celebration", "stories"],
      location: "Austin, TX",
      people: ["Grandma Rose", "Mom", "Dad", "Uncle Jim"],
      createdAt: "2024-02-28T20:15:00Z"
    },
    {
      id: 3,
      title: "Hiking Mount Whitney",
      description: "Completed my first major mountain hike! The sunrise from the summit was breathtaking.",
      category: "adventure",
      emotion: "accomplished",
      date: "2024-01-20",
      tags: ["hiking", "nature", "challenge", "sunrise"],
      location: "Mount Whitney, CA",
      people: ["Alex (hiking buddy)"],
      createdAt: "2024-01-20T16:45:00Z"
    },
    {
      id: 4,
      title: "Learning to Play Guitar",
      description: "Finally played my first complete song without mistakes! It was 'Wonderwall' - cliché but satisfying.",
      category: "personal-growth",
      emotion: "proud",
      date: "2024-04-10",
      tags: ["music", "learning", "guitar", "achievement"],
      location: "Home",
      people: [],
      createdAt: "2024-04-10T21:30:00Z"
    },
    {
      id: 5,
      title: "Unexpected Kindness from Stranger",
      description: "Car broke down in the rain, and a stranger stopped to help. Restored my faith in humanity.",
      category: "human-connection",
      emotion: "touched",
      date: "2024-05-03",
      tags: ["kindness", "strangers", "help", "humanity"],
      location: "Highway 101",
      people: ["Kind stranger (didn't get name)"],
      createdAt: "2024-05-03T14:20:00Z"
    },
    {
      id: 6,
      title: "First Time Cooking for Friends",
      description: "Hosted a dinner party and actually pulled it off! The pasta turned out perfect and everyone loved it.",
      category: "social",
      emotion: "confident",
      date: "2024-06-12",
      tags: ["cooking", "friends", "hosting", "success"],
      location: "My apartment",
      people: ["Emma", "Jordan", "Lisa", "Carlos"],
      createdAt: "2024-06-12T23:45:00Z"
    }
  ];
}

// Routes

// GET /api/memories - Get all memories with optional filtering
app.get('/api/memories', async (req, res) => {
  try {
    const memories = await loadMemories();
    let filteredMemories = memories;

    // Filter by category
    if (req.query.category) {
      filteredMemories = filteredMemories.filter(m => 
        m.category.toLowerCase() === req.query.category.toLowerCase()
      );
    }

    // Filter by emotion
    if (req.query.emotion) {
      filteredMemories = filteredMemories.filter(m => 
        m.emotion.toLowerCase() === req.query.emotion.toLowerCase()
      );
    }

    // Filter by tag
    if (req.query.tag) {
      filteredMemories = filteredMemories.filter(m => 
        m.tags.some(tag => tag.toLowerCase().includes(req.query.tag.toLowerCase()))
      );
    }

    // Search in title and description
    if (req.query.search) {
      const searchTerm = req.query.search.toLowerCase();
      filteredMemories = filteredMemories.filter(m => 
        m.title.toLowerCase().includes(searchTerm) || 
        m.description.toLowerCase().includes(searchTerm)
      );
    }

    // Sort by date (newest first by default)
    filteredMemories.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const paginatedMemories = filteredMemories.slice(startIndex, endIndex);

    res.json({
      memories: paginatedMemories,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(filteredMemories.length / limit),
        totalMemories: filteredMemories.length,
        hasNext: endIndex < filteredMemories.length,
        hasPrev: startIndex > 0
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch memories' });
  }
});

// GET /api/memories/:id - Get specific memory
app.get('/api/memories/:id', async (req, res) => {
  try {
    const memories = await loadMemories();
    const memory = memories.find(m => m.id === parseInt(req.params.id));
    
    if (!memory) {
      return res.status(404).json({ error: 'Memory not found' });
    }
    
    res.json(memory);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch memory' });
  }
});

// POST /api/memories - Create new memory
app.post('/api/memories', async (req, res) => {
  try {
    const memories = await loadMemories();
    const newMemory = {
      id: Math.max(...memories.map(m => m.id), 0) + 1,
      title: req.body.title || '',
      description: req.body.description || '',
      category: req.body.category || 'general',
      emotion: req.body.emotion || 'neutral',
      date: req.body.date || new Date().toISOString().split('T')[0],
      tags: req.body.tags || [],
      location: req.body.location || '',
      people: req.body.people || [],
      createdAt: new Date().toISOString()
    };

    memories.push(newMemory);
    await saveMemories(memories);
    
    res.status(201).json(newMemory);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create memory' });
  }
});

// PUT /api/memories/:id - Update memory
app.put('/api/memories/:id', async (req, res) => {
  try {
    const memories = await loadMemories();
    const index = memories.findIndex(m => m.id === parseInt(req.params.id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Memory not found' });
    }
    
    memories[index] = {
      ...memories[index],
      ...req.body,
      id: parseInt(req.params.id), // Ensure ID doesn't change
      updatedAt: new Date().toISOString()
    };
    
    await saveMemories(memories);
    res.json(memories[index]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update memory' });
  }
});

// DELETE /api/memories/:id - Delete memory
app.delete('/api/memories/:id', async (req, res) => {
  try {
    const memories = await loadMemories();
    const index = memories.findIndex(m => m.id === parseInt(req.params.id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Memory not found' });
    }
    
    memories.splice(index, 1);
    await saveMemories(memories);
    
    res.json({ message: 'Memory deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete memory' });
  }
});

// GET /api/stats - Get memory statistics
app.get('/api/stats', async (req, res) => {
  try {
    const memories = await loadMemories();
    
    const stats = {
      totalMemories: memories.length,
      categoryCounts: {},
      emotionCounts: {},
      memoriesThisYear: 0,
      memoriesThisMonth: 0,
      mostUsedTags: {}
    };

    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();

    memories.forEach(memory => {
      // Category counts
      stats.categoryCounts[memory.category] = 
        (stats.categoryCounts[memory.category] || 0) + 1;

      // Emotion counts
      stats.emotionCounts[memory.emotion] = 
        (stats.emotionCounts[memory.emotion] || 0) + 1;

      // Year/month counts
      const memoryDate = new Date(memory.date);
      if (memoryDate.getFullYear() === currentYear) {
        stats.memoriesThisYear++;
        if (memoryDate.getMonth() === currentMonth) {
          stats.memoriesThisMonth++;
        }
      }

      // Tag counts
      memory.tags.forEach(tag => {
        stats.mostUsedTags[tag] = (stats.mostUsedTags[tag] || 0) + 1;
      });
    });

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// GET /api/random - Get random memory
app.get('/api/random', async (req, res) => {
  try {
    const memories = await loadMemories();
    if (memories.length === 0) {
      return res.status(404).json({ error: 'No memories found' });
    }
    
    const randomMemory = memories[Math.floor(Math.random() * memories.length)];
    res.json(randomMemory);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch random memory' });
  }
});

// Root endpoint with API documentation
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Memory Bank API',
    version: '1.0.0',
    description: 'A personal memory tracking API for storing and retrieving life experiences',
    endpoints: {
      'GET /api/memories': 'Get all memories (supports filtering by category, emotion, tag, search)',
      'GET /api/memories/:id': 'Get specific memory by ID',
      'POST /api/memories': 'Create new memory',
      'PUT /api/memories/:id': 'Update existing memory',
      'DELETE /api/memories/:id': 'Delete memory',
      'GET /api/stats': 'Get memory statistics',
      'GET /api/random': 'Get random memory'
    },
    sampleQuery: '/api/memories?category=adventure&limit=5'
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Initialize sample data on first run
async function initialize() {
  try {
    await loadMemories();
    console.log('Memory Bank API initialized successfully');
  } catch (error) {
    console.error('Failed to initialize:', error);
  }
}

app.listen(PORT, () => {
  console.log(`Memory Bank API running on port ${PORT}`);
  initialize();
});

module.exports = app;