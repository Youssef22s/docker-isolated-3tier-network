# Docker Isolated 3-Tier Architecture

A simple, secure, and fully containerized 3-tier web application architecture demonstrating Docker networking, container isolation, and internal DNS resolution.

## Architecture Overview

This project consists of three main components communicating within a **Custom Bridge Network**:

1. **Nginx (Reverse Proxy):** The only public-facing service (Port 80). It routes incoming HTTP requests to the backend.
2. **Node.js (Backend API):** Completely isolated from the outside world. It processes requests and interacts with the database.
3. **MongoDB (Database):** Highly secure and private. It has no external ports exposed and is only accessible by the Node.js backend.

## Key Features

- **Custom Bridge Network (`my-custom-bridge`):** Ensures seamless and isolated communication between containers.
- **Security by Default:** Both the Node.js backend and MongoDB containers are hidden from the host machine and the internet.
- **Internal DNS Resolution:** Containers discover and communicate with each other using their container names (e.g., `http://node-backend:3000` and `mongodb://mongodb:27017`) instead of fragile IP addresses.
