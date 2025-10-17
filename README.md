# Dynamic Data Table Manager

A comprehensive data table management application built with Next.js 14, Redux Toolkit, and Material UI.

## 🚀 Features

### Core Features
- ✅ **Dynamic Table View**
  - Sortable columns (ASC/DESC)
  - Global search functionality
  - Client-side pagination
  
- ✅ **Column Management**
  - Show/hide columns dynamically
  - Add custom columns
  - Persistent column preferences
  
- ✅ **Import/Export**
  - CSV import with validation
  - CSV export (visible columns only)
  - Error handling for invalid formats

### Bonus Features
- ✅ **Inline Editing**
  - Double-click to edit cells
  - Field validation
  - Bulk save/cancel operations
  
- ✅ **Row Actions**
  - Edit and delete with confirmation
  - Bulk edit support
  
- ✅ **Theme Support**
  - Light/Dark mode toggle
  - Persistent theme preference
  
- ✅ **Column Reordering**
  - Drag-and-drop columns
  - Persistent order
  
- ✅ **Responsive Design**
  - Mobile-friendly layout
  - Adaptive toolbar

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **State Management:** Redux Toolkit with Redux Persist
- **UI Library:** Material UI (MUI) v5
- **Language:** TypeScript
- **Form Handling:** React Hook Form
- **CSV Processing:** PapaParse
- **File Export:** FileSaver.js
- **Drag & Drop:** @dnd-kit

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/dynamic-table-manager.git

# Navigate to project directory
cd dynamic-table-manager

# Install dependencies
npm install
# or
yarn install

# Run development server
npm run dev
# or
yarn dev


Project Structure
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── providers.tsx      # Redux & Theme providers
├── components/            # React components
│   ├── DataTable/        # Table components
│   ├── ImportExport/     # Import/Export components
│   └── ThemeToggle.tsx   # Theme switcher
├── store/                # Redux store
│   ├── slices/          # Redux slices
│   └── store.ts         # Store configuration
└── utils/               # Utility functions