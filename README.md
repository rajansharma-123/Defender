# Defender - DDoS Protection System

A comprehensive DDoS (Distributed Denial of Service) protection system with real-time monitoring, traffic analysis, and automated IP blocking capabilities. This system consists of a Node.js/Express backend and a React frontend dashboard.

## Features

- 🛡️ **Real-time DDoS Detection**: Monitors incoming requests and detects potential DDoS attacks
- 🚫 **Automatic IP Blocking**: Automatically blocks suspicious IPs that exceed rate limits
- 📊 **Live Dashboard**: React-based dashboard showing real-time traffic statistics
- ⏱️ **Rate Limiting**: Configurable rate limiting middleware to prevent abuse
- 📈 **Traffic Monitoring**: Track total requests and blocked IPs
- 🔄 **Auto-unblock**: Automatically unblocks IPs after a cooldown period

## Project Structure

```
ddos-protection-system/
├── backend/
│   ├── detection/
│   │   └── ddosDetector.py      # Python-based DDoS detection logic
│   ├── middleware/
│   │   └── rateLimiter.js       # Rate limiting middleware
│   ├── routes/
│   │   └── trafficRoutes.js     # Traffic statistics routes
│   ├── logs/                    # Log files directory
│   └── server.js                # Main backend server
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx    # Main dashboard component
│   │   │   ├── StatsCard.jsx    # Statistics card component
│   │   │   ├── TrafficChart.jsx # Traffic visualization
│   │   │   ├── BlockedIPs.jsx   # Blocked IPs list
│   │   │   └── LogsTable.jsx    # Logs table component
│   │   ├── App.jsx              # Main React app
│   │   └── main.jsx             # React entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **Python 3** (for DDoS detection script)

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install express
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Starting the Backend Server

From the project root:
```bash
node backend/server.js
```

The backend server will start on port 5000. You should see:
```
Backend running on port 5000
```

### Starting the Frontend Development Server

From the frontend directory:
```bash
npm run dev
```

The frontend will typically run on `http://localhost:5173` (Vite default port).

### Building for Production

To build the frontend for production:
```bash
cd frontend
npm run build
```

## Configuration

### Rate Limiting

The rate limiter can be configured in `backend/middleware/rateLimiter.js`:

- `LIMIT`: Maximum requests per time window (default: 100 requests/minute)
- `WINDOW`: Time window in milliseconds (default: 60 seconds)
- `BLOCK_TIME`: Duration to block an IP in milliseconds (default: 2 minutes)

### DDoS Detection Threshold

The DDoS detection threshold can be adjusted in `backend/detection/ddosDetector.py`:

- `THRESHOLD`: Requests per second threshold (default: 100)

## API Endpoints

### `GET /`
Returns server status.

**Response:**
```json
{
  "status": "Server Running Normally"
}
```

### `GET /stats`
Returns traffic statistics.

**Response:**
```json
{
  "totalRequests": 1234,
  "blockedIPs": ["192.168.1.100", "10.0.0.5"]
}
```

## How It Works

1. **Request Monitoring**: All incoming requests are tracked by IP address
2. **Rate Limiting**: Each IP is limited to a configurable number of requests per time window
3. **Attack Detection**: When an IP exceeds the rate limit, it's flagged as a potential DDoS attack
4. **IP Blocking**: Suspicious IPs are automatically blocked for a specified duration
5. **Auto-unblock**: After the block period expires, IPs are automatically unblocked

## Technologies Used

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **Python**: DDoS detection logic

### Frontend
- **React**: UI library
- **Vite**: Build tool and dev server

## Security Considerations

- This is a basic DDoS protection system suitable for learning and small-scale applications
- For production use, consider:
  - Using more sophisticated detection algorithms
  - Implementing distributed rate limiting (Redis-based)
  - Adding CAPTCHA challenges
  - Integrating with cloud-based DDoS protection services
  - Logging and alerting mechanisms

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Author

Created by [rajansharma-123](https://github.com/rajansharma-123)
