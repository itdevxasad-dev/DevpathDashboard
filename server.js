const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to read localStorage data from a mock file
// Since server doesn't have access to browser localStorage, we'll read from a JSON file
const getStudentsFromStorage = () => {
    try {
        // In production, this would be a database
        // For development, we'll read from localStorage simulation file
        const dataPath = path.join(__dirname, 'storage', 'users.json');

        if (fs.existsSync(dataPath)) {
            const data = fs.readFileSync(dataPath, 'utf8');
            return JSON.parse(data);
        }
        return [];
    } catch (error) {
        console.error('Error reading students:', error);
        return [];
    }
};

// Save students to storage
const saveStudentsToStorage = (students) => {
    try {
        const dataPath = path.join(__dirname, 'storage', 'users.json');
        const dir = path.dirname(dataPath);

        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        fs.writeFileSync(dataPath, JSON.stringify(students, null, 2));
        return true;
    } catch (error) {
        console.error('Error saving students:', error);
        return false;
    }
};

// API Routes

// Get all students
app.get('/api/students', (req, res) => {
    const students = getStudentsFromStorage();
    res.json({
        success: true,
        count: students.length,
        data: students.map(student => ({
            id: student.id,
            fullName: student.fullName,
            firstName: student.firstName,
            lastName: student.lastName,
            email: student.email,
            phone: student.phone,
            city: student.city,
            gender: student.gender,
            registeredAt: student.registeredAt
            // Note: password is not included for security
        }))
    });
});

// Get single student by ID
app.get('/api/students/:id', (req, res) => {
    const students = getStudentsFromStorage();
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);

    if (!student) {
        return res.status(404).json({
            success: false,
            message: 'Student not found'
        });
    }

    res.json({
        success: true,
        data: {
            id: student.id,
            fullName: student.fullName,
            firstName: student.firstName,
            lastName: student.lastName,
            email: student.email,
            phone: student.phone,
            city: student.city,
            gender: student.gender,
            registeredAt: student.registeredAt
        }
    });
});

// Get statistics
app.get('/api/stats', (req, res) => {
    const students = getStudentsFromStorage();

    // Calculate statistics
    const totalStudents = students.length;
    const maleCount = students.filter(s => s.gender === 'Erkak').length;
    const femaleCount = students.filter(s => s.gender === 'Ayol').length;

    // Group by city
    const citiesCount = students.reduce((acc, student) => {
        acc[student.city] = (acc[student.city] || 0) + 1;
        return acc;
    }, {});

    res.json({
        success: true,
        data: {
            totalStudents,
            maleStudents: maleCount,
            femaleStudents: femaleCount,
            citiesCount,
            topCities: Object.entries(citiesCount)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
                .map(([city, count]) => ({ city, count }))
        }
    });
});

// Sync endpoint - receives students data from frontend localStorage
app.post('/api/sync', (req, res) => {
    const { students } = req.body;

    if (!students || !Array.isArray(students)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid data format'
        });
    }

    const saved = saveStudentsToStorage(students);

    if (saved) {
        res.json({
            success: true,
            message: 'Students data synced successfully',
            count: students.length
        });
    } else {
        res.status(500).json({
            success: false,
            message: 'Failed to sync students data'
        });
    }
});

// ------------------ Compatibility / Additional Endpoints ------------------
// The server will try to read storage from this project first, then fall back
// to the attached DevPath Students folder (if present) so both apps share data.
const EXTERNAL_STORAGE_DIR = path.join(__dirname, '..', 'DevPath Students', 'storage');

const findExternalPath = (fileName) => {
    try {
        const candidate = path.join(__dirname, 'storage', fileName);
        if (fs.existsSync(candidate)) return candidate;
        const external = path.join(__dirname, '..', 'DevPath Students', 'storage', fileName);
        if (fs.existsSync(external)) return external;
        // Also check absolute known path on user's Desktop
        const desktopCandidate = path.join('C:\\Users\\user\\Desktop\\DevPath Students', 'storage', fileName);
        if (fs.existsSync(desktopCandidate)) return desktopCandidate;
        return candidate; // default location
    } catch (err) {
        console.error('findExternalPath error', err);
        return path.join(__dirname, 'storage', fileName);
    }
};

const getCoursesFromStorage = () => {
    try {
        const dataPath = findExternalPath('courses.json');
        if (fs.existsSync(dataPath)) {
            const data = fs.readFileSync(dataPath, 'utf8');
            return JSON.parse(data);
        }
        return [];
    } catch (error) {
        console.error('Error reading courses:', error);
        return [];
    }
};

const saveCoursesToStorage = (courses) => {
    try {
        const dataPath = path.join(__dirname, 'storage', 'courses.json');
        const dir = path.dirname(dataPath);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(dataPath, JSON.stringify(courses, null, 2));
        return true;
    } catch (error) {
        console.error('Error saving courses:', error);
        return false;
    }
};

// Alias /api/users -> /api/students for frontend compatibility
app.get('/api/users', (req, res) => {
    const students = getStudentsFromStorage();
    res.json({ success: true, count: students.length, data: students });
});

app.get('/api/users/:id', (req, res) => {
    const students = getStudentsFromStorage();
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);
    if (!student) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: student });
});

app.delete('/api/users/:id', (req, res) => {
    const students = getStudentsFromStorage();
    const studentId = parseInt(req.params.id);
    const idx = students.findIndex(s => s.id === studentId);
    if (idx === -1) return res.status(404).json({ success: false, message: 'User not found' });
    students.splice(idx, 1);
    const saved = saveStudentsToStorage(students);
    if (saved) return res.json({ success: true, message: 'User deleted' });
    return res.status(500).json({ success: false, message: 'Failed to delete user' });
});

// Simple auth endpoints (register/login) backed by storage
app.post('/api/auth/register', (req, res) => {
    const payload = req.body;
    if (!payload) return res.status(400).json({ success: false, message: 'Missing payload' });

    const students = getStudentsFromStorage();
    const id = payload.id || Date.now();
    const newUser = {
        id,
        firstName: payload.firstName || (payload.name ? payload.name.split(' ')[0] : ''),
        lastName: payload.lastName || (payload.name ? payload.name.split(' ').slice(1).join(' ') : ''),
        name: payload.name || payload.firstName || '',
        email: payload.email || '',
        phone: payload.phone || '',
        city: payload.city || '',
        gender: payload.gender || '',
        password: payload.password || '',
        registeredAt: new Date().toISOString()
    };

    students.push(newUser);
    const saved = saveStudentsToStorage(students);
    if (saved) return res.json({ success: true, data: newUser });
    return res.status(500).json({ success: false, message: 'Failed to save user' });
});

app.post('/api/auth/login', (req, res) => {
    const { email, phone, password } = req.body || {};
    const students = getStudentsFromStorage();
    const user = students.find(u => (email && u.email === email) || (phone && u.phone === phone));
    if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    if (user.password && password && user.password !== password) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    return res.json({ success: true, data: user });
});

app.get('/api/courses', (req, res) => {
    const courses = getCoursesFromStorage();
    res.json({ success: true, count: courses.length, data: courses });
});

app.post('/api/courses', (req, res) => {
    const payload = req.body;
    if (!payload) return res.status(400).json({ success: false, message: 'Missing payload' });
    const courses = getCoursesFromStorage();
    const id = payload.id || Date.now();
    const newCourse = { id, title: payload.title || payload.name || 'Untitled', description: payload.description || '', createdAt: new Date().toISOString(), ownerId: payload.ownerId || null };
    courses.push(newCourse);
    const saved = saveCoursesToStorage(courses);
    if (saved) return res.json({ success: true, data: newCourse });
    return res.status(500).json({ success: false, message: 'Failed to save course' });
});

app.get('/api/users/:id/courses', (req, res) => {
    const courses = getCoursesFromStorage();
    res.json({ success: true, data: courses.filter(c => c.ownerId === Number(req.params.id)) });
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Students API Server is running',
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Students API Server running on http://localhost:${PORT}`);
    console.log(`📊 API Endpoints:`);
    console.log(`   - GET  /api/health - Health check`);
    console.log(`   - GET  /api/students - Get all students`);
    console.log(`   - GET  /api/students/:id - Get student by ID`);
    console.log(`   - GET  /api/stats - Get statistics`);
    console.log(`   - POST /api/sync - Sync students data`);
});
