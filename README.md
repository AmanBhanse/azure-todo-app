# Azure Functions TODO Application 📝

A serverless TODO application built with **Azure Functions** using TypeScript and **Azurite** for local development.

## 🚀 Features

- ✅ **Add TODO items** with custom titles
- ✅ **View all TODO items** with completion status
- ✅ **Delete TODO items** by index
- ✅ **RESTful API** endpoints
- ✅ **Local development** with Azurite
- ✅ **TypeScript** support
- ✅ **Azure Functions v4** runtime

## 🛠️ Prerequisites

- **Node.js** (v18 or later)
- **npm** or **yarn**
- **Azure Functions Core Tools** v4
- **Azurite** (for local Azure Storage emulation)

### Installing Prerequisites

```bash
# Install Azure Functions Core Tools
npm install -g azure-functions-core-tools@4 --unsafe-perm true

# Install Azurite for local development
npm install -g azurite
```

## 📦 Installation

1. **Clone the repository**:

   ```bash
   git clone <your-repo-url>
   cd Porsche
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Build the project**:
   ```bash
   npm run build
   ```

## 🏃‍♂️ Running the Application

### Option 1: Using VS Code Tasks (Recommended)

1. Open the project in VS Code
2. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
3. Type "Tasks: Run Task"
4. Select "func: host start"

### Option 2: Manual Setup

1. **Start Azurite** (in a separate terminal):

   ```bash
   azurite --silent --location ./azurite --debug ./azurite/debug.log
   ```

2. **Start the Functions app**:
   ```bash
   npm start
   ```

The application will be available at: `http://localhost:7071`

## 🌐 API Endpoints

### 1. Display All TODOs

- **Method**: `GET`
- **URL**: `http://localhost:7071/api/displayTodos`
- **Description**: Returns all TODO items as JSON

**Example Response**:

```json
[
  {
    "title": "Learn Azure Functions",
    "done": true
  },
  {
    "title": "Build an app",
    "done": false
  },
  {
    "title": "Deploy to Azure",
    "done": false
  }
]
```

### 2. Add New TODO Item

- **Method**: `POST` or `GET`
- **URL**: `http://localhost:7071/api/addTodoItem?title=<your-todo-title>`
- **Description**: Adds a new TODO item with the specified title

**Example**:

```bash
curl "http://localhost:7071/api/addTodoItem?title=Buy groceries"
```

**Example Response**:

```
Created New Todo with :{"title":"Buy groceries","done":false}
```

### 3. Delete TODO Item

- **Method**: `POST` or `GET`
- **URL**: `http://localhost:7071/api/deleteTodoItem?index=<item-index>`
- **Description**: Deletes a TODO item by its index (0-based)

**Example**:

```bash
curl "http://localhost:7071/api/deleteTodoItem?index=0"
```

**Example Response**:

```
OPERATION SUCCESS : Deleted Item
```

## 🧪 Testing the API

### Using cURL

```bash
# Get all todos
curl http://localhost:7071/api/displayTodos

# Add a new todo
curl "http://localhost:7071/api/addTodoItem?title=Complete README"

# Delete a todo (index 1)
curl "http://localhost:7071/api/deleteTodoItem?index=1"
```

### Using a Web Browser

Simply navigate to the URLs in your browser:

- `http://localhost:7071/api/displayTodos`
- `http://localhost:7071/api/addTodoItem?title=Test Task`
- `http://localhost:7071/api/deleteTodoItem?index=0`

## 📁 Project Structure

```
Porsche/
├── .vscode/                 # VS Code configuration
│   ├── extensions.json      # Recommended extensions
│   ├── launch.json         # Debug configuration
│   ├── settings.json       # Project settings
│   └── tasks.json          # Build tasks
├── src/
│   ├── functions/
│   │   └── todoTriggers.ts  # Main TODO API functions
│   └── index.ts            # Application setup
├── __azurite_db*__.json    # Azurite database files (ignored)
├── __blobstorage__/        # Local blob storage (ignored)
├── __queuestorage__/       # Local queue storage (ignored)
├── .funcignore             # Files ignored during deployment
├── .gitignore              # Git ignored files
├── host.json               # Azure Functions host configuration
├── local.settings.json     # Local development settings (ignored)
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## ⚙️ Available Scripts

```bash
# Build the TypeScript code
npm run build

# Watch for changes and rebuild
npm run watch

# Clean the build output
npm run clean

# Start the Functions runtime (builds first)
npm start

# Run tests (placeholder)
npm test
```

## 🔧 Configuration

### VS Code Settings

The project includes optimized VS Code settings for Azure Functions development:

- Auto-deployment configuration
- TypeScript language support
- Debug configuration for Node.js
- Recommended extensions

### TypeScript Configuration

```json
{
  "compilerOptions": {
    "module": "commonjs",
    "target": "es6",
    "outDir": "dist",
    "rootDir": ".",
    "sourceMap": true,
    "strict": false
  }
}
```

### Azure Functions Configuration

```json
{
  "version": "2.0",
  "extensionBundle": {
    "id": "Microsoft.Azure.Functions.ExtensionBundle",
    "version": "[4.*, 5.0.0)"
  }
}
```

## 🚀 Deployment to Azure

1. **Login to Azure**:

   ```bash
   az login
   ```

2. **Create a Resource Group**:

   ```bash
   az group create --name myResourceGroup --location westus2
   ```

3. **Create a Storage Account**:

   ```bash
   az storage account create --name mystorageaccount \
     --resource-group myResourceGroup \
     --location westus2 \
     --sku Standard_LRS
   ```

4. **Create a Function App**:

   ```bash
   az functionapp create --resource-group myResourceGroup \
     --consumption-plan-location westus2 \
     --runtime node \
     --runtime-version 18 \
     --functions-version 4 \
     --name my-todo-app \
     --storage-account mystorageaccount
   ```

5. **Deploy the Function App**:
   ```bash
   func azure functionapp publish my-todo-app
   ```

## 🔍 Troubleshooting

### Common Issues

1. **Port 7071 already in use**:

   ```bash
   # Kill the process using the port
   lsof -ti:7071 | xargs kill -9
   ```

2. **Azurite not starting**:

   ```bash
   # Check if Azurite is installed globally
   npm list -g azurite

   # Reinstall if necessary
   npm install -g azurite
   ```

3. **TypeScript compilation errors**:
   ```bash
   # Clean and rebuild
   npm run clean && npm run build
   ```

### Debug Mode

To debug the application in VS Code:

1. Set breakpoints in your TypeScript code
2. Press `F5` or go to Run > Start Debugging
3. The debugger will attach to the running Functions host

## 📝 Data Model

```typescript
type TodoItem = {
  title: string; // The task description
  done: boolean; // Completion status
};
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and commit: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Azure Functions team for the excellent framework
- Microsoft for Azurite local development tools
- VS Code team for the amazing development experience

---

**Happy Coding! 🎉**
