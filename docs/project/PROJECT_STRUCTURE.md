# YourSkopje - Project Structure

Welcome to the YourSkopje full-stack application. This document provides an overview of the organized project structure.

## 📁 Project Structure

```
yourskopje-app/
├── 📂 backend/          # Backend API service (Node.js/TypeScript)
├── 📂 frontend/         # Frontend web application (React/TypeScript)
├── 📂 initdb/           # Database initialization files
├── 📂 docs/             # Documentation (organized by category)
│   ├── 📂 setup/        # Setup and installation guides
│   ├── 📂 deployment/   # Deployment documentation
│   ├── 📂 features/     # Feature implementation docs
│   └── 📄 README.md     # Main project documentation
├── 📂 scripts/          # Automation and utility scripts
│   ├── 📂 setup/        # Setup automation scripts
│   ├── 📂 dev/          # Development scripts
│   └── 📂 testing/      # Testing scripts
├── 📂 config/           # Configuration templates
├── 📄 docker-compose.yml
├── 📄 package.json
└── 📄 .env
```

## 🚀 Quick Start

1. **Read the Documentation**: Start with `docs/README.md` for comprehensive project information
2. **Setup**: Follow the guides in `docs/setup/` for initial configuration
3. **Development**: Use scripts in `scripts/dev/` to start development servers
4. **Deployment**: Refer to `docs/deployment/` for deployment instructions

## 📚 Documentation

All project documentation has been organized in the `docs/` directory:

- **Setup Guides** (`docs/setup/`): Installation and configuration instructions
- **Feature Documentation** (`docs/features/`): Implementation details for all features
- **Deployment Guides** (`docs/deployment/`): Deployment and hosting information

## 🛠️ Scripts

Automation scripts are organized in the `scripts/` directory:

- **Setup Scripts** (`scripts/setup/`): Automated setup and configuration
- **Development Scripts** (`scripts/dev/`): Development server management
- **Testing Scripts** (`scripts/testing/`): Testing and verification utilities

## ⚙️ Configuration

Configuration templates are available in the `config/` directory. Copy and customize these templates for your deployment needs.

## 🏗️ Architecture

- **Backend**: Node.js/TypeScript API with PostgreSQL database
- **Frontend**: React/TypeScript single-page application
- **Database**: PostgreSQL with automated initialization
- **Deployment**: Docker containerization with multiple deployment options

## 📝 Getting Started

For detailed setup instructions, please see:
1. `docs/README.md` - Complete project overview
2. `docs/setup/SETUP_STATUS.md` - Current setup checklist
3. `docs/setup/FREE_SETUP.md` - Free deployment guide

## 🤝 Contributing

When adding new documentation or scripts, please maintain the organized structure:
- Documentation goes in `docs/` with appropriate subdirectory
- Scripts go in `scripts/` with appropriate subdirectory
- Configuration templates go in `config/`
