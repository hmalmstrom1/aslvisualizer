# ASL State Machine Visualizer

A React-based visualization tool for Amazon States Language (ASL) state machines using ReactFlow.

## Features

- Drag and drop JSON files containing ASL definitions
- Interactive visualization of state machines
- View state details by clicking on nodes
- Responsive layout with a collapsible details panel
- Support for all ASL state types (Task, Choice, Wait, Succeed, Fail, Pass, Parallel, Map)

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Usage

1. Click "Upload" or drag and drop an ASL JSON file
2. The state machine will be rendered automatically
3. Click on any node to view its details in the right panel
4. Pan and zoom the canvas as needed
5. Use the controls in the bottom-left corner to zoom in/out or fit the view

## Example ASL

Here's a simple example of an ASL definition you can use for testing:

```json
{
  "Comment": "A simple example of the Amazon States Language using a Pass state",
  "StartAt": "HelloWorld",
  "States": {
    "HelloWorld": {
      "Type": "Pass",
      "Result": "Hello World!",
      "End": true
    }
  }
}
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
