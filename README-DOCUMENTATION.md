# Emzor Pharmaceutical Website Documentation

# CHAPTER FOUR: SYSTEM DESIGN AND IMPLEMENTATION

## 4.1 Objective of Design

The main objectives of the pharmaceutical website design are:

1. To provide a user-friendly interface for customers to browse pharmaceutical products
2. To implement a secure authentication system for user registration and login
3. To create an efficient cart system for product selection and purchase
4. To design a comprehensive account management system for users
5. To ensure responsive design across different screen sizes
6. To implement search functionality for easy product discovery
7. To create a secure checkout process with validation
8. To provide order tracking and history for users

The system is designed to be simple, intuitive, and accessible while maintaining the professional appearance expected of a pharmaceutical website.

## 4.2 System Architecture in Terms of Tiers

The pharmaceutical website follows a client-side architecture pattern built with Next.js, leveraging its App Router for efficient routing and React for the component-based UI. 

```mermaid
flowchart TD
    subgraph "Client Tier"
        UI[User Interface Components]
        State[Client-side State Management]
        Auth[Authentication Context]
        Search[Search Context]
        LocalStore[LocalStorage Data]
    end
    
    UI <--> State
    State <--> LocalStore
    UI <--> Auth
    UI <--> Search
    Auth <--> LocalStore
    Search <--> LocalStore

    style UI fill:#b3e0ff,stroke:#0066cc
    style State fill:#b3e0ff,stroke:#0066cc
    style Auth fill:#b3e0ff,stroke:#0066cc
    style Search fill:#b3e0ff,stroke:#0066cc
    style LocalStore fill:#b3e0ff,stroke:#0066cc
```
**Figure 4.1: Client-side Architecture Diagram**

The system uses a client-side architecture where all data is stored in the browser's localStorage. This approach was specifically chosen to create a standalone prototype without backend dependencies. Key components include:

1. **UI Layer**: React components that render the user interface
2. **Context Layer**: React context providers for authentication and search functionality
3. **Local Storage Layer**: Persistent data storage in the browser

## 4.3 Choice of Programming Environment

The website is built using the following technologies:

1. **Next.js 14+**: A React framework that provides server-side rendering, routing, and other optimizations
2. **React**: A JavaScript library for building user interfaces with components
3. **TypeScript**: A strongly typed programming language that builds on JavaScript
4. **Tailwind CSS**: A utility-first CSS framework for rapid UI development
5. **localStorage API**: Browser-based storage for persistent data

The choice of Next.js with the App Router provides efficient client-side navigation, improved performance through automatic code splitting, and a simplified development experience. TypeScript adds type safety to prevent runtime errors, while Tailwind CSS enables rapid UI development with consistent design patterns.

## 4.4 Database Structure

Since this is a prototype implementation, the system uses the browser's localStorage instead of a traditional database. The localStorage structure is organized as follows:

```mermaid
erDiagram
    USER {
        string id
        string name
        string email
        string phone
        string address
    }
    CART-ITEM {
        string productId
        int quantity
    }
    PRODUCT {
        string id
        string name
        string description
        float price
        string imageUrl
        string category
        boolean inStock
    }
    
    USER ||--o{ CART-ITEM : has
    CART-ITEM }o--|| PRODUCT : references

    style USER fill:#ffcccc,stroke:#ff6666
    style CART-ITEM fill:#ccffcc,stroke:#66ff66
    style PRODUCT fill:#ccccff,stroke:#6666ff
```
**Figure 4.2: Data Structure Diagram**

The localStorage structure consists of the following key entities:
- **User**: Contains user profile information
- **Cart Items**: Contains product IDs and quantities added to cart
- **Products**: Contains product details (stored as mock data in the code)

## 4.5 Database Table Definition

While the system doesn't use traditional database tables, the data structure is defined through TypeScript interfaces and organized in localStorage. These structures are presented below in tabular format.

**Table 4.1: User Data Structure**

| Field | Data Type | Description | Constraint |
|-------|-----------|-------------|------------|
| id | string | Unique identifier for the user | Primary Key |
| name | string | Full name of the user | Required |
| email | string | Email address for authentication | Required, Unique |
| phone | string | Contact phone number | Optional |
| address | string | Shipping/billing address | Optional |

As shown in Table 4.1, the User data structure contains essential fields for authentication and account management. This structure is used for user registration, login verification, and displaying account information.

**Table 4.2: Cart Item Data Structure**

| Field | Data Type | Description | Constraint |
|-------|-----------|-------------|------------|
| productId | string | Reference to product | Foreign Key |
| quantity | number | Number of items in cart | Minimum 1 |

Table 4.2 illustrates the CartItem structure which creates the relationship between users and products in the shopping cart. Each cart item stores a reference to the product and its quantity.

**Table 4.3: Product Data Structure**

| Field | Data Type | Description | Constraint |
|-------|-----------|-------------|------------|
| id | string | Unique identifier for the product | Primary Key |
| name | string | Product name | Required |
| description | string | Detailed product description | Required |
| price | number | Product price in currency | Required, > 0 |
| imageUrl | string | URL to product image | Required |
| category | string | Product category | Required |
| inStock | boolean | Product availability status | Required |

Table 4.3 represents the Product data structure which contains all the information needed to display and manage pharmaceutical products in the online store.

## 4.6 Input and Output Screen Format

The pharmaceutical website features various input and output screens designed to facilitate user interaction with the system. Detailed screenshots of all screens are available in Appendix B.

**Input Screens**: The system includes input mechanisms for authentication (login/registration forms), product search, checkout information (shipping and payment details), and account settings updates.

**Output Screens**: The system presents information through several key screens including the product catalog, product details, shopping cart summary, order confirmations, account dashboard, order history, and search results pages.

All screens follow a consistent design language using Tailwind CSS components, ensuring a cohesive user experience across the application. The responsive design adapts seamlessly to different screen sizes from mobile to desktop devices.

## 4.7 Program Algorithm

The key algorithms implemented in the system are described below as sequential steps:

### Authentication Algorithm

1. Start authentication process
2. Check if user is attempting to register or login
   - If registering:
     a. Collect user information (name, email, password, optional phone and address)
     b. Validate all required fields
     c. Create new user object with unique ID
     d. Store user object in localStorage
     e. Set authentication status to true
   - If logging in:
     a. Collect user credentials (email and password)
     b. Validate credentials against stored user data
     c. If valid, set authentication status to true
     d. If invalid, display error message
3. If authentication successful, redirect to account page
4. If authentication failed, prompt for correct credentials
5. End authentication process

### Shopping Cart Algorithm

1. Start cart operation process
2. User views product details
3. User selects "Add to Cart" action
4. System retrieves current cart from localStorage
5. System adds product to cart with specified quantity
   - If product already exists in cart, increment quantity
   - If product is new, add new entry with quantity = 1
6. System updates cart in localStorage
7. User decides to continue shopping or view cart
   - If continuing to shop, return to product listings
   - If viewing cart, display cart contents
8. In cart view, user can:
   - Update product quantities
   - Remove products
   - Proceed to checkout
9. If proceeding to checkout:
   - Verify user is authenticated
   - If not authenticated, redirect to login
   - If authenticated, proceed to checkout process
10. Complete order and clear cart
11. End cart operation process

### Search Algorithm

1. Start search process
2. User enters search query in search field
3. System trims whitespace and normalizes query string
4. Check if query is empty
   - If empty, return all products or empty result set
   - If not empty, continue search process
5. Filter product database based on query string
   - Match against product name, description, and category
   - Apply any additional filters (category, price range, etc.)
6. Sort results based on relevance or user-selected criteria
7. Return matching products to user interface
8. Display search results to user
9. End search process

## 4.8 Program Flowcharts

### Overall Application Flow

```mermaid
flowchart TD
    A([Start Application]) --> B[Load App with Next.js]
    B --> C[Initialize Context Providers]
    C --> D[Check User Authentication Status]
    D --> E{User Logged In?}
    E -->|Yes| F[Load User Data from localStorage]
    E -->|No| G[Continue as Guest]
    F --> H[Render Application UI]
    G --> H
    H --> I[User Interaction]
    I --> J{Action Type?}
    J -->|Browse Products| K[View Product Listings]
    J -->|Search| L[Search Products]
    J -->|Cart Operations| M[Manage Cart]
    J -->|Account Management| N[Access Account Pages]
    J -->|Checkout| O[Process Order]
    K --> I
    L --> I
    M --> I
    N --> I
    O --> I

    style A fill:#f9d5e5,stroke:#d64161
    style B fill:#85d6ff,stroke:#4d94ff
    style C fill:#85d6ff,stroke:#4d94ff
    style D fill:#85d6ff,stroke:#4d94ff
    style E fill:#eeeeee,stroke:#333333
    style F fill:#85d6ff,stroke:#4d94ff
    style G fill:#85d6ff,stroke:#4d94ff
    style H fill:#b5e7a0,stroke:#86af49
    style I fill:#b5e7a0,stroke:#86af49
    style J fill:#eeeeee,stroke:#333333
    style K fill:#b5e7a0,stroke:#86af49
    style L fill:#b5e7a0,stroke:#86af49
    style M fill:#b5e7a0,stroke:#86af49
    style N fill:#b5e7a0,stroke:#86af49
    style O fill:#b5e7a0,stroke:#86af49
```
**Figure 4.6: Overall Application Flow**

### User Account Management Flow

```mermaid
flowchart TD
    A([Access Account Section]) --> B{User Authenticated?}
    B -->|No| C[Redirect to Login]
    B -->|Yes| D[View Account Dashboard]
    C --> E[Enter Login Credentials]
    E --> F{Valid Credentials?}
    F -->|No| G[Display Error]
    F -->|Yes| H[Login Success]
    G --> E
    H --> D
    D --> I{Select Account Feature}
    I -->|Profile| J[Edit Personal Information]
    I -->|Orders| K[View Order History]
    I -->|Settings| L[Manage Account Settings]
    I -->|Logout| M([End Session])
    J --> N[Save Changes to localStorage]
    K --> O[Display Order Details]
    L --> P[Update Settings in localStorage]
    M --> Q[Clear Auth Data]
    N --> D
    O --> D
    P --> D
    Q --> C

    style A fill:#f9d5e5,stroke:#d64161
    style B fill:#eeeeee,stroke:#333333
    style C fill:#b5e7a0,stroke:#86af49
    style D fill:#b5e7a0,stroke:#86af49
    style E fill:#b5e7a0,stroke:#86af49
    style F fill:#eeeeee,stroke:#333333
    style G fill:#ff9aa2,stroke:#c94c4c
    style H fill:#85d6ff,stroke:#4d94ff
    style I fill:#eeeeee,stroke:#333333
    style J fill:#b5e7a0,stroke:#86af49
    style K fill:#b5e7a0,stroke:#86af49
    style L fill:#b5e7a0,stroke:#86af49
    style M fill:#f9d5e5,stroke:#d64161
    style N fill:#85d6ff,stroke:#4d94ff
    style O fill:#b5e7a0,stroke:#86af49
    style P fill:#85d6ff,stroke:#4d94ff
    style Q fill:#85d6ff,stroke:#4d94ff
```
**Figure 4.7: User Account Management Flow**

### Checkout Process Flow

```mermaid
flowchart TD
    A([Start Checkout]) --> B{Cart Empty?}
    B -->|Yes| C[Redirect to Products]
    B -->|No| D{User Logged In?}
    D -->|No| E[Redirect to Login]
    D -->|Yes| F[Step 1: Shipping Info]
    F --> G[Validate Shipping Details]
    G --> H{Valid Details?}
    H -->|No| I[Show Errors]
    H -->|Yes| J[Step 2: Payment Info]
    I --> F
    J --> K[Validate Payment Details]
    K --> L{Valid Details?}
    L -->|No| M[Show Errors]
    L -->|Yes| N[Step 3: Order Review]
    M --> J
    N --> O[Place Order]
    O --> P[Save Order to localStorage]
    P --> Q[Clear Cart]
    Q --> R[Show Order Confirmation]
    R --> S([End])
    C --> S
    E --> S

    style A fill:#f9d5e5,stroke:#d64161
    style B fill:#eeeeee,stroke:#333333
    style C fill:#b5e7a0,stroke:#86af49
    style D fill:#eeeeee,stroke:#333333
    style E fill:#b5e7a0,stroke:#86af49
    style F fill:#b5e7a0,stroke:#86af49
    style G fill:#85d6ff,stroke:#4d94ff
    style H fill:#eeeeee,stroke:#333333
    style I fill:#ff9aa2,stroke:#c94c4c
    style J fill:#b5e7a0,stroke:#86af49
    style K fill:#85d6ff,stroke:#4d94ff
    style L fill:#eeeeee,stroke:#333333
    style M fill:#ff9aa2,stroke:#c94c4c
    style N fill:#b5e7a0,stroke:#86af49
    style O fill:#b5e7a0,stroke:#86af49
    style P fill:#85d6ff,stroke:#4d94ff
    style Q fill:#85d6ff,stroke:#4d94ff
    style R fill:#b5e7a0,stroke:#86af49
    style S fill:#f9d5e5,stroke:#d64161
```
**Figure 4.8: Checkout Process Flow**

## 4.9 Hardware Requirements

The minimum hardware requirements for deploying and running the pharmaceutical website are:

1. **Development Environment**:
   - CPU: Dual-core processor, 2.0 GHz or higher
   - RAM: 8GB minimum, 16GB recommended
   - Storage: 256GB SSD with at least 10GB free space
   - Display: 1366 x 768 resolution or higher
   - Input devices: Keyboard and mouse/trackpad

2. **Production Environment** (for hosting the website):
   - Cloud-based hosting with standard tier specifications
   - Minimum 1GB RAM allocation
   - At least 10GB storage space
   - Sufficient network bandwidth for expected traffic

3. **Client Environment** (for users accessing the website):
   - Any device with a modern web browser (desktop, laptop, tablet, or smartphone)
   - Minimum screen resolution of 320px width for mobile devices
   - Stable internet connection (minimum 1 Mbps)

## 4.10 Software Requirements

The software requirements for the pharmaceutical website include:

1. **Development Environment**:
   - Operating System: Windows 10/11, macOS 10.15+, or Linux
   - Node.js: v18.17.0 or higher
   - npm: v9.6.7 or higher (comes with Node.js)
   - Code Editor: Visual Studio Code, WebStorm, or similar
   - Git: v2.30.0 or higher for version control
   - Web browser: Latest version of Chrome, Firefox, Safari, or Edge

2. **Runtime Dependencies**:
   - Next.js: v14.0.0 or higher
   - React: v18.0.0 or higher
   - TypeScript: v5.0.0 or higher
   - Tailwind CSS: v3.3.0 or higher

3. **Client Requirements**:
   - Modern web browser with JavaScript enabled
   - Support for localStorage API
   - Browsers: Latest version of Chrome, Firefox, Safari, or Edge
   - JavaScript enabled
   - Cookies enabled (for session management)

## 4.11 Documentation

The website includes comprehensive documentation to aid in development, maintenance, and usage:

1. **Code Documentation**:
   - TypeScript interfaces define data structures
   - Component-level documentation explains functionality
   - Functions include descriptive comments for complex logic
   - Type definitions for props and state

2. **User Documentation**:
   - Account creation and login procedures
   - Product browsing and search instructions
   - Shopping cart usage
   - Checkout process walkthrough
   - Order tracking information

3. **Technical Documentation**:
   - Project structure explanation
   - Component hierarchy
   - State management approach
   - Routing configuration
   - Local storage data schema

4. **Maintenance Documentation**:
   - Setup and installation instructions
   - Development workflow
   - Deployment procedures
   - Testing procedures
   - Common issues and troubleshooting

# CHAPTER FIVE: SUMMARY, CONCLUSION AND RECOMMENDATION

## 5.1 Summary

The pharmaceutical website project has successfully implemented a comprehensive e-commerce solution for an online pharmacy. The system provides essential features including user authentication, product browsing, shopping cart functionality, checkout process, and account management. The website was built using modern web technologies like Next.js, React, TypeScript, and Tailwind CSS, with data persistence handled through the browser's localStorage API.

Key achievements of the project include:

1. Development of a responsive user interface that works across various device sizes
2. Implementation of a client-side authentication system for user management
3. Creation of a product catalog with search and filter capabilities
4. Development of a shopping cart system with quantity management
5. Implementation of a multi-step checkout process with form validation
6. Creation of user account features including profile management, order history, and settings
7. Implementation of search functionality for product discovery

The application maintains a clean and professional design that aligns with the expectations of a pharmaceutical website while ensuring ease of use. The use of TypeScript throughout the codebase enhances code quality and reduces potential runtime errors.

## 5.2 Conclusion

The development of the Emzor Pharmaceutical website demonstrates the effectiveness of modern frontend frameworks in creating robust e-commerce solutions. By leveraging Next.js's App Router, React's component-based architecture, and Tailwind CSS's utility-first approach, we were able to deliver a feature-rich application with excellent user experience.

The client-side approach using localStorage provides a practical solution for prototyping and development purposes. This approach eliminates the need for backend infrastructure during the initial development phase, allowing for faster iteration and testing.

The project successfully meets all the design objectives outlined in Chapter 4, providing users with a seamless shopping experience for pharmaceutical products. The attention to user experience details, such as form validation, error handling, and visual feedback, enhances the overall quality of the application.

## 5.3 Recommendation

Based on the development experience and the current state of the application, the following recommendations are proposed for future enhancements:

1. **Backend Integration**: Replace the localStorage implementation with a proper backend service using Node.js/Express or a similar technology, with a database like MongoDB or PostgreSQL for persistent data storage.

2. **Authentication Enhancement**: Implement JWT-based authentication with proper password hashing and protection against common security vulnerabilities.

3. **Payment Integration**: Integrate with payment gateways like Stripe, PayPal, or local payment providers to enable real transactions.

4. **Product Management**: Develop an admin panel for managing products, categories, inventory, and orders.

5. **Prescription Handling**: Add functionality for uploading and verifying prescriptions for prescription-only medications.

6. **Performance Optimization**: Implement image optimization, lazy loading, and code splitting to improve performance, especially for mobile users.

7. **Analytics Integration**: Add analytics tracking to gather insights on user behavior and improve the shopping experience.

8. **Multi-language Support**: Implement internationalization to support multiple languages based on the target market.

9. **Automated Testing**: Add comprehensive test coverage with Jest and React Testing Library to ensure reliability.

10. **Progressive Web App**: Convert the application to a PWA to enable offline functionality and improved mobile experience.

These recommendations would transform the prototype into a production-ready e-commerce platform for pharmaceutical sales, enhancing both user experience and business capabilities.
