# HRM System Specification

## 1. Project Overview

- **Project Name**: Hospital Resource Management (HRM) System
- **Project Type**: Single Page Application (React)
- **Core Functionality**: A web-based system to manage hospital resources including doctors, patients, rooms, and appointments with full CRUD operations
- **Target Users**: Hospital administrators and staff

## 2. UI/UX Specification

### Layout Structure

- **Global Layout**: Sidebar navigation (left) + Main content area (right)
- **Sidebar**: Fixed 240px width, contains logo and module navigation
- **Header**: 64px height with page title and user info
- **Content Area**: Fluid width, scrollable content with table/cards
- **Responsive Breakpoints**:
  - Desktop: >= 1024px (full sidebar)
  - Tablet: 768px - 1023px (collapsible sidebar)
  - Mobile: < 768px (hamburger menu)

### Visual Design

- **Color Palette**:
  - Primary: `#2563EB` (Blue 600)
  - Primary Hover: `#1D4ED8` (Blue 700)
  - Secondary: `#64748B` (Slate 500)
  - Accent/Success: `#10B981` (Emerald 500)
  - Danger: `#EF4444` (Red 500)
  - Warning: `#F59E0B` (Amber 500)
  - Background: `#F8FAFC` (Slate 50)
  - Card Background: `#FFFFFF`
  - Text Primary: `#1E293B` (Slate 800)
  - Text Secondary: `#64748B` (Slate 500)
  - Border: `#E2E8F0` (Slate 200)

- **Typography**:
  - Font Family: `"Inter", -apple-system, BlinkMacSystemFont, sans-serif`
  - Heading 1: 28px, weight 700
  - Heading 2: 22px, weight 600
  - Heading 3: 18px, weight 600
  - Body: 14px, weight 400
  - Small: 12px, weight 400

- **Spacing System**: 4px base unit (4, 8, 12, 16, 24, 32, 48)

- **Visual Effects**:
  - Card shadows: `0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)`
  - Hover shadows: `0 4px 6px rgba(0,0,0,0.1)`
  - Border radius: 8px (cards), 6px (buttons), 4px (inputs)
  - Transitions: 150ms ease-in-out

### Components

- **Sidebar**: Logo at top, navigation links with icons, active state highlight
- **Navigation Item**: Icon + Label, hover bg `#F1F5F9`, active bg `#DBEAFE` with primary color text
- **Data Table**: Striped rows, sortable headers, action buttons per row
- **Form Modal**: Centered overlay with backdrop, form fields, action buttons
- **Button**:
  - Primary: Blue bg, white text
  - Secondary: White bg, slate border
  - Danger: Red bg, white text
  - States: hover (darken 10%), disabled (opacity 0.5)
- **Input**: Full width, border, focus ring primary color
- **Select**: Native select with custom styling
- **Modal**: Backdrop blur, centered white card, close button
- **Toast**: Bottom-right notifications for success/error

## 3. Functionality Specification

### Core Features

#### Module Navigation
- Sidebar with 4 modules: Doctors, Patients, Rooms, Appointments
- Click to switch between modules
- Active module highlighted

#### Doctor Management (CRUD)
- List all doctors in table
- Fields: id, name, specialization, phone, email, status
- Create new doctor via modal form
- Edit existing doctor
- Delete doctor with confirmation
- API endpoints (assuming REST):
  - GET /api/doctors - list all
  - GET /api/doctors/:id - get one
  - POST /api/doctors - create
  - PUT /api/doctors/:id - update
  - DELETE /api/doctors/:id - delete

#### Patient Management (CRUD)
- List all patients in table
- Fields: id, name, dateOfBirth, gender, phone, address, bloodType
- Create new patient via modal form
- Edit existing patient
- Delete patient with confirmation
- API: /api/patients

#### Room Management (CRUD)
- List all rooms in table
- Fields: id, roomNumber, roomType, capacity, status, floor
- Create new room via modal form
- Edit existing room
- Delete room with confirmation
- API: /api/rooms

#### Appointment Management (CRUD)
- List all appointments in table
- Fields: id, patientId, doctorId, appointmentDate, status, notes
- Create new appointment via modal form
- Edit existing appointment
- Delete appointment with confirmation
- API: /api/appointments

### User Interactions
- Click "Add New" button → Opens modal with empty form
- Click "Edit" button in row → Opens modal with pre-filled data
- Click "Delete" button → Shows confirmation dialog
- Click "Save" in modal → Validates and submits to API
- Success: Close modal, show toast, refresh list
- Error: Show error toast with message

### Data Handling
- All API calls to `http://localhost:5037/`
- Loading states during API calls
- Error handling with user-friendly messages
- Form validation (required fields)

### Edge Cases
- Empty list: Show "No data available" message
- API error: Show error toast, keep current data
- Network offline: Show offline message
- Form validation errors: Highlight invalid fields

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Sidebar displays with 4 module links
- [ ] Active module is highlighted in sidebar
- [ ] Table displays data with proper columns
- [ ] Modal opens centered with form
- [ ] Buttons have proper styling and hover states
- [ ] Colors match the specified palette

### Functional Checkpoints
- [ ] Can navigate between all 4 modules
- [ ] Can view list of all entities
- [ ] Can create new Doctor
- [ ] Can create new Patient
- [ ] Can create new Room
- [ ] Can create new Appointment
- [ ] Can edit existing entities
- [ ] Can delete entities with confirmation
- [ ] API calls made to http://localhost:5037/
- [ ] Loading states shown during API calls
- [ ] Error handling works correctly