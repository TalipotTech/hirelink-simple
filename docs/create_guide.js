const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, 
        Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType, 
        LevelFormat, PageNumber, ShadingType, PageBreak } = require('docx');
const fs = require('fs');

const COLORS = {
  primary: '1e3a5f',
  secondary: '4a90a4',
  accent: 'e87a25',
  code: '2d2d2d',
  codeBg: 'f4f4f4'
};

const tableBorder = { style: BorderStyle.SINGLE, size: 1, color: 'cccccc' };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };

// Helper to create code blocks
const codeBlock = (lines) => lines.map(line => 
  new Paragraph({
    shading: { fill: COLORS.codeBg, type: ShadingType.CLEAR },
    spacing: { before: 0, after: 0 },
    children: [new TextRun({ text: line || ' ', font: 'Courier New', size: 18 })]
  })
);

// Helper for numbered steps
const step = (num, text) => new Paragraph({
  spacing: { before: 200, after: 100 },
  children: [
    new TextRun({ text: `Step ${num}: `, bold: true, color: COLORS.accent }),
    new TextRun({ text: text })
  ]
});

const doc = new Document({
  styles: {
    default: { document: { run: { font: 'Arial', size: 22 } } },
    paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal',
        run: { size: 52, bold: true, color: COLORS.primary, font: 'Arial' },
        paragraph: { spacing: { before: 0, after: 120 }, alignment: AlignmentType.CENTER } },
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 36, bold: true, color: COLORS.primary, font: 'Arial' },
        paragraph: { spacing: { before: 400, after: 120 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 28, bold: true, color: COLORS.secondary, font: 'Arial' },
        paragraph: { spacing: { before: 300, after: 100 }, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 24, bold: true, color: '333333', font: 'Arial' },
        paragraph: { spacing: { before: 200, after: 80 }, outlineLevel: 2 } },
    ]
  },
  numbering: {
    config: [
      { reference: 'steps1', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ]
  },
  sections: [{
    properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    headers: {
      default: new Header({ children: [new Paragraph({ 
        alignment: AlignmentType.RIGHT,
        children: [new TextRun({ text: 'HireLink - Step by Step Guide', color: COLORS.secondary, size: 20 })]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({ 
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: 'Page ', size: 20 }), new TextRun({ children: [PageNumber.CURRENT], size: 20 })]
      })] })
    },
    children: [
      // ======================= TITLE PAGE =======================
      new Paragraph({ spacing: { before: 1500 } }),
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun('HireLink Booking System')] }),
      new Paragraph({ 
        alignment: AlignmentType.CENTER, 
        spacing: { after: 300 },
        children: [new TextRun({ text: 'Step-by-Step Development Guide', size: 32, color: COLORS.secondary })] 
      }),
      new Paragraph({ 
        alignment: AlignmentType.CENTER,
        spacing: { after: 600 },
        children: [new TextRun({ text: 'For Beginners Learning Spring Boot + React', size: 24, italics: true })] 
      }),
      new Paragraph({ 
        alignment: AlignmentType.CENTER,
        shading: { fill: 'f0f7fa', type: ShadingType.CLEAR },
        spacing: { before: 400, after: 400 },
        children: [new TextRun({ text: 'Academic Project Documentation', size: 22 })]
      }),
      
      new Paragraph({ children: [new PageBreak()] }),
      
      // ======================= TABLE OF CONTENTS =======================
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('Table of Contents')] }),
      new Paragraph({ children: [new TextRun('1. Introduction & Prerequisites')] }),
      new Paragraph({ children: [new TextRun('2. Understanding the Architecture')] }),
      new Paragraph({ children: [new TextRun('3. Setting Up the Backend (Spring Boot)')] }),
      new Paragraph({ children: [new TextRun('4. Creating Entity Classes')] }),
      new Paragraph({ children: [new TextRun('5. Creating Repository Interfaces')] }),
      new Paragraph({ children: [new TextRun('6. Creating DTOs (Data Transfer Objects)')] }),
      new Paragraph({ children: [new TextRun('7. Creating the Service Layer')] }),
      new Paragraph({ children: [new TextRun('8. Creating the Controller Layer')] }),
      new Paragraph({ children: [new TextRun('9. Setting Up the Frontend (React)')] }),
      new Paragraph({ children: [new TextRun('10. Testing the Application')] }),
      new Paragraph({ children: [new TextRun('11. API Reference')] }),
      
      new Paragraph({ children: [new PageBreak()] }),
      
      // ======================= SECTION 1 =======================
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('1. Introduction & Prerequisites')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('1.1 What We Will Build')] }),
      new Paragraph({ 
        spacing: { after: 200 },
        children: [new TextRun('A simple Booking Management System with:')] 
      }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [new TextRun('Backend REST API using Spring Boot 3.x')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [new TextRun('Frontend UI using React 18.x')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [new TextRun('MySQL database for data storage')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [new TextRun('Full CRUD operations (Create, Read, Update, Delete)')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('1.2 Prerequisites')] }),
      new Table({
        columnWidths: [3000, 3000, 3360],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ borders: cellBorders, shading: { fill: COLORS.primary, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Software', bold: true, color: 'FFFFFF' })] })] }),
            new TableCell({ borders: cellBorders, shading: { fill: COLORS.primary, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Version', bold: true, color: 'FFFFFF' })] })] }),
            new TableCell({ borders: cellBorders, shading: { fill: COLORS.primary, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Purpose', bold: true, color: 'FFFFFF' })] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Java JDK')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('17')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Run Spring Boot')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Maven')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('3.9+')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Build backend')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Node.js')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('20.x')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Run React')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('MySQL')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('8.0')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Database')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('VS Code / IntelliJ')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Latest')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Code editor')] })] }),
          ]}),
        ]
      }),
      
      new Paragraph({ children: [new PageBreak()] }),
      
      // ======================= SECTION 2 =======================
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('2. Understanding the Architecture')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('2.1 Three-Tier Architecture')] }),
      new Paragraph({ children: [new TextRun('Our application follows a three-tier architecture:')] }),
      new Paragraph({ spacing: { before: 200 } }),
      ...codeBlock([
        '┌─────────────────────────────────────────────────────────┐',
        '│                    FRONTEND (React)                      │',
        '│              User Interface - Port 3000                  │',
        '└─────────────────────────┬───────────────────────────────┘',
        '                          │ HTTP Requests (JSON)',
        '                          ▼',
        '┌─────────────────────────────────────────────────────────┐',
        '│                   BACKEND (Spring Boot)                  │',
        '│              REST API Server - Port 8080                 │',
        '│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │',
        '│  │Controller│→ │ Service  │→ │Repository│              │',
        '│  └──────────┘  └──────────┘  └──────────┘              │',
        '└─────────────────────────┬───────────────────────────────┘',
        '                          │ SQL Queries',
        '                          ▼',
        '┌─────────────────────────────────────────────────────────┐',
        '│                    DATABASE (MySQL)                      │',
        '│              Data Storage - Port 3306                    │',
        '└─────────────────────────────────────────────────────────┘',
      ]),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('2.2 Backend Layers Explained')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [
        new TextRun({ text: 'Controller: ', bold: true }),
        new TextRun('Handles HTTP requests, calls service methods')
      ]}),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [
        new TextRun({ text: 'Service: ', bold: true }),
        new TextRun('Contains business logic, validation')
      ]}),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [
        new TextRun({ text: 'Repository: ', bold: true }),
        new TextRun('Handles database operations (CRUD)')
      ]}),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [
        new TextRun({ text: 'Entity: ', bold: true }),
        new TextRun('Java class that maps to database table')
      ]}),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [
        new TextRun({ text: 'DTO: ', bold: true }),
        new TextRun('Data Transfer Object for API requests/responses')
      ]}),
      
      new Paragraph({ children: [new PageBreak()] }),
      
      // ======================= SECTION 3 =======================
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('3. Setting Up the Backend')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('3.1 Create Database')] }),
      step(1, 'Open MySQL command line or MySQL Workbench'),
      step(2, 'Run these SQL commands:'),
      ...codeBlock([
        'CREATE DATABASE hirelink_simple;',
        'USE hirelink_simple;',
      ]),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('3.2 Create Project Structure')] }),
      step(1, 'Create the following folder structure:'),
      ...codeBlock([
        'hirelink-simple/',
        '├── backend/',
        '│   ├── src/main/java/com/hirelink/',
        '│   │   ├── config/',
        '│   │   ├── controller/',
        '│   │   ├── dto/',
        '│   │   ├── entity/',
        '│   │   ├── repository/',
        '│   │   ├── service/',
        '│   │   └── HirelinkApplication.java',
        '│   ├── src/main/resources/',
        '│   │   └── application.properties',
        '│   └── pom.xml',
        '└── frontend/',
        '    └── (React files)',
      ]),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('3.3 Configure pom.xml')] }),
      new Paragraph({ children: [new TextRun('The pom.xml file defines project dependencies. Key dependencies:')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [
        new TextRun({ text: 'spring-boot-starter-web: ', bold: true }),
        new TextRun('For REST API')
      ]}),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [
        new TextRun({ text: 'spring-boot-starter-data-jpa: ', bold: true }),
        new TextRun('For database operations')
      ]}),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [
        new TextRun({ text: 'mysql-connector-j: ', bold: true }),
        new TextRun('MySQL driver')
      ]}),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [
        new TextRun({ text: 'lombok: ', bold: true }),
        new TextRun('Reduces boilerplate code')
      ]}),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('3.4 Configure application.properties')] }),
      new Paragraph({ children: [new TextRun('This file contains all configuration settings:')] }),
      ...codeBlock([
        '# Server runs on port 8080',
        'server.port=8080',
        '',
        '# Database connection',
        'spring.datasource.url=jdbc:mysql://localhost:3306/hirelink_simple',
        'spring.datasource.username=root',
        'spring.datasource.password=YOUR_PASSWORD',
        '',
        '# JPA settings',
        'spring.jpa.hibernate.ddl-auto=update  # Auto-create tables',
        'spring.jpa.show-sql=true              # Show SQL queries',
      ]),
      
      new Paragraph({ children: [new PageBreak()] }),
      
      // ======================= SECTION 4 =======================
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('4. Creating Entity Classes')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('4.1 What is an Entity?')] }),
      new Paragraph({ children: [new TextRun('An Entity is a Java class that maps to a database table. Each instance = one row.')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('4.2 Key Annotations')] }),
      new Table({
        columnWidths: [3000, 6360],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ borders: cellBorders, shading: { fill: COLORS.secondary, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Annotation', bold: true, color: 'FFFFFF' })] })] }),
            new TableCell({ borders: cellBorders, shading: { fill: COLORS.secondary, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Purpose', bold: true, color: 'FFFFFF' })] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: '@Entity', font: 'Courier New' })] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Marks class as a JPA entity')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: '@Table', font: 'Courier New' })] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Specifies table name')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: '@Id', font: 'Courier New' })] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Marks primary key')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: '@GeneratedValue', font: 'Courier New' })] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Auto-generate ID')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: '@Column', font: 'Courier New' })] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Customize column properties')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun({ text: '@ManyToOne', font: 'Courier New' })] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Define relationship (many bookings to one customer)')] })] }),
          ]}),
        ]
      }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('4.3 Booking Entity Example')] }),
      ...codeBlock([
        '@Entity',
        '@Table(name = "bookings")',
        'public class Booking {',
        '    ',
        '    @Id',
        '    @GeneratedValue(strategy = GenerationType.IDENTITY)',
        '    private Long id;',
        '    ',
        '    @ManyToOne',
        '    @JoinColumn(name = "customer_id")',
        '    private User customer;',
        '    ',
        '    @Column(nullable = false)',
        '    private LocalDate scheduledDate;',
        '    ',
        '    @Enumerated(EnumType.STRING)',
        '    private BookingStatus status;',
        '}',
      ]),
      
      new Paragraph({ children: [new PageBreak()] }),
      
      // ======================= SECTION 5 =======================
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('5. Creating Repository Interfaces')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('5.1 What is a Repository?')] }),
      new Paragraph({ children: [new TextRun('A Repository handles all database operations. Spring Data JPA automatically implements common methods!')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('5.2 Methods You Get for Free')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [new TextRun({ text: 'save(entity)', font: 'Courier New' }), new TextRun(' - Insert or update')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [new TextRun({ text: 'findById(id)', font: 'Courier New' }), new TextRun(' - Find by ID')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [new TextRun({ text: 'findAll()', font: 'Courier New' }), new TextRun(' - Get all records')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [new TextRun({ text: 'deleteById(id)', font: 'Courier New' }), new TextRun(' - Delete by ID')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [new TextRun({ text: 'count()', font: 'Courier New' }), new TextRun(' - Count records')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('5.3 Custom Query Methods')] }),
      new Paragraph({ children: [new TextRun('Spring generates SQL from method names:')] }),
      ...codeBlock([
        '// Method name → Generated SQL',
        'findByCustomerId(Long id) → SELECT * FROM bookings WHERE customer_id = ?',
        'findByStatus(Status s)    → SELECT * FROM bookings WHERE status = ?',
        'findByScheduledDateBetween(d1, d2) → SELECT * WHERE date BETWEEN ? AND ?',
      ]),
      
      new Paragraph({ children: [new PageBreak()] }),
      
      // ======================= SECTION 6-8 Summary =======================
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('6-8. DTOs, Service, and Controller')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('6. DTO (Data Transfer Object)')] }),
      new Paragraph({ children: [new TextRun('DTOs carry data between frontend and backend. Benefits:')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [new TextRun('Hide internal entity structure')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [new TextRun('Add validation rules with annotations')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [new TextRun('Send only required data')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('7. Service Layer')] }),
      new Paragraph({ children: [new TextRun('Contains business logic. Annotate with @Service.')] }),
      ...codeBlock([
        '@Service',
        'public class BookingService {',
        '    @Autowired',
        '    private BookingRepository repository;',
        '    ',
        '    public Booking createBooking(CreateRequest req) {',
        '        // Validation logic here',
        '        // Business rules here',
        '        return repository.save(booking);',
        '    }',
        '}',
      ]),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('8. Controller Layer')] }),
      new Paragraph({ children: [new TextRun('Handles HTTP requests. Annotate with @RestController.')] }),
      ...codeBlock([
        '@RestController',
        '@RequestMapping("/api/bookings")',
        'public class BookingController {',
        '    ',
        '    @GetMapping           // GET /api/bookings',
        '    @GetMapping("/{id}")  // GET /api/bookings/1',
        '    @PostMapping          // POST /api/bookings',
        '    @PutMapping("/{id}")  // PUT /api/bookings/1',
        '    @DeleteMapping("/{id}") // DELETE /api/bookings/1',
        '}',
      ]),
      
      new Paragraph({ children: [new PageBreak()] }),
      
      // ======================= SECTION 9 =======================
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('9. Setting Up the Frontend')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('9.1 React Project Setup')] }),
      step(1, 'Navigate to frontend folder'),
      step(2, 'Install dependencies:'),
      ...codeBlock([
        'npm install',
      ]),
      step(3, 'Start development server:'),
      ...codeBlock([
        'npm run dev',
      ]),
      new Paragraph({ children: [new TextRun('Frontend will run at: http://localhost:3000')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('9.2 Key React Concepts Used')] }),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [
        new TextRun({ text: 'useState: ', bold: true }),
        new TextRun('Manage component state (data that changes)')
      ]}),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [
        new TextRun({ text: 'useEffect: ', bold: true }),
        new TextRun('Run code when component loads (fetch data)')
      ]}),
      new Paragraph({ numbering: { reference: 'bullets', level: 0 }, children: [
        new TextRun({ text: 'axios: ', bold: true }),
        new TextRun('HTTP client for API calls')
      ]}),
      
      new Paragraph({ children: [new PageBreak()] }),
      
      // ======================= SECTION 10 =======================
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('10. Running the Application')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('10.1 Start Backend')] }),
      ...codeBlock([
        'cd backend',
        'mvn spring-boot:run',
      ]),
      new Paragraph({ children: [new TextRun('Wait for: "HireLink Booking System Started!"')] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('10.2 Start Frontend')] }),
      ...codeBlock([
        'cd frontend',
        'npm run dev',
      ]),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun('10.3 Access the Application')] }),
      new Table({
        columnWidths: [3500, 5860],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ borders: cellBorders, shading: { fill: COLORS.accent, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Service', bold: true, color: 'FFFFFF' })] })] }),
            new TableCell({ borders: cellBorders, shading: { fill: COLORS.accent, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'URL', bold: true, color: 'FFFFFF' })] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Frontend UI')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('http://localhost:3000')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Backend API')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('http://localhost:8080/api/bookings')] })] }),
          ]}),
        ]
      }),
      
      new Paragraph({ children: [new PageBreak()] }),
      
      // ======================= SECTION 11 =======================
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('11. API Reference')] }),
      
      new Paragraph({ children: [new TextRun('Complete list of CRUD endpoints:')] }),
      new Paragraph({ spacing: { after: 200 } }),
      
      new Table({
        columnWidths: [1500, 4000, 3860],
        rows: [
          new TableRow({ tableHeader: true, children: [
            new TableCell({ borders: cellBorders, shading: { fill: COLORS.primary, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Method', bold: true, color: 'FFFFFF' })] })] }),
            new TableCell({ borders: cellBorders, shading: { fill: COLORS.primary, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Endpoint', bold: true, color: 'FFFFFF' })] })] }),
            new TableCell({ borders: cellBorders, shading: { fill: COLORS.primary, type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'Description', bold: true, color: 'FFFFFF' })] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, shading: { fill: 'd4edda', type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'GET', bold: true })] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('/api/bookings')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Get all bookings')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, shading: { fill: 'd4edda', type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'GET', bold: true })] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('/api/bookings/{id}')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Get booking by ID')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, shading: { fill: 'cce5ff', type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'POST', bold: true })] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('/api/bookings')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Create new booking')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, shading: { fill: 'fff3cd', type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'PUT', bold: true })] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('/api/bookings/{id}')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Update booking')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, shading: { fill: 'd1ecf1', type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'PATCH', bold: true })] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('/api/bookings/{id}/status')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Update status only')] })] }),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders: cellBorders, shading: { fill: 'f8d7da', type: ShadingType.CLEAR }, children: [new Paragraph({ children: [new TextRun({ text: 'DELETE', bold: true })] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('/api/bookings/{id}')] })] }),
            new TableCell({ borders: cellBorders, children: [new Paragraph({ children: [new TextRun('Delete booking')] })] }),
          ]}),
        ]
      }),
      
      new Paragraph({ spacing: { before: 400 } }),
      new Paragraph({ 
        alignment: AlignmentType.CENTER,
        shading: { fill: 'e8f4f8', type: ShadingType.CLEAR },
        spacing: { before: 200, after: 200 },
        children: [new TextRun({ text: '— End of Guide —', italics: true, color: COLORS.primary })]
      }),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('/home/claude/hirelink-simple/docs/HireLink_StepByStep_Guide.docx', buffer);
  console.log('Step-by-Step Guide created successfully!');
});
