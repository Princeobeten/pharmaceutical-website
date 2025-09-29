This request asks for a README file to help build a minimal prototype of a pharmaceutical website, based on the provided document, using Next.js (App Router), MongoDB, and Mongoose via hooks for data access. Since the core task is to create a project structure and guide for a modern tech stack based on the provided requirements (like pages and features), and **not** to fetch external, factual information, a direct response based on the project document and general knowledge of the requested technologies is appropriate.

The document outlines the website's structure and features, which will inform the prototype's components and data model.

**Website Structure from Source:**
[cite\_start]The main menu contains four sub-menus: **ABOUT US**, **CONTACT US**, **SERVICES**, and **ONLINE STORE**[cite: 195]. [cite\_start]There is also a welcome/home page and an FAQs section[cite: 211].

  * **Main Pages:**
      * [cite\_start]Home/Welcome Page [cite: 211]
      * [cite\_start]About Us [cite: 195, 211] [cite\_start](Information about Emzor Pharmaceutical [cite: 48, 196, 211][cite\_start], Organization structure, Code of ethics, History [cite: 214])
      * [cite\_start]Contact Us [cite: 195, 211] [cite\_start](Contact information [cite: 211])
      * [cite\_start]Services [cite: 195, 211] [cite\_start](Services they offer [cite: 211])
      * [cite\_start]FAQs (Frequently Asked Questions) [cite: 211]
      * [cite\_start]Online Store [cite: 195, 211] [cite\_start](Store for drugs and information, order/purchase product online [cite: 211])

**Data/System Requirements from Source (for MongoDB Model):**
The system needs to manage:

  * [cite\_start]A **database for storing the pharmaceutical information**[cite: 43].
  * [cite\_start]A **database for drugs storage**[cite: 44].
  * [cite\_start]An **online store** (for drugs and medical consumables)[cite: 13, 45, 141].
  * [cite\_start]**Customers' personal data** (name, sex, phone number, nationality, address, mode of payment, and purchases made)[cite: 85].
  * [cite\_start]A system to handle **online ordering/purchase**[cite: 45, 89, 141].
  * [cite\_start]A system to handle **questions from customers (FAQs)**[cite: 13, 211].

Based on this, the MongoDB models should include:

1.  [cite\_start]**Product/Drug:** To store details of drugs and medical consumables[cite: 13, 44].
2.  [cite\_start]**Customer/User:** To store user/customer details[cite: 85].
3.  [cite\_start]**Order:** To record customer purchases[cite: 85].
4.  [cite\_start]**FAQ:** To store frequently asked questions and answers[cite: 13].

**Technology Stack:**

  * **Frontend/Backend Framework:** Next.js 14+ (App Router)
  * **Styling:** Tailwind CSS (a common choice for quick prototypes)
  * **Database:** MongoDB
  * **ODM (Object Data Modeling):** Mongoose
  * **State Management/Data Layer:** React Context (for binding data integration)

I will now generate the README.md based on this analysis. No further tool use is needed.This README file outlines the steps, structure, and technical details required to build a minimal prototype of the Emzor Pharmaceutical Website using the specified technologies.

# Minimal Prototype: Emzor Pharmaceutical Website

This project is a minimal prototype of the Emzor Pharmaceutical Website, focusing on the core navigation and data management required for an online pharmaceutical presence, as outlined in the project document.

## 🚀 Tech Stack

| Component | Technology | Rationale |
| :--- | :--- | :--- |
| **Framework** | **Next.js 14+** | Modern web development with **App Router** for robust routing and server components. |
| **Database** | **MongoDB** | Flexible, document-based NoSQL database, ideal for prototypes. |
| **ODM** | **Mongoose** | Provides structure and validation for MongoDB, utilized via React hooks. |
| **Styling** | **Tailwind CSS** | Utility-first CSS for rapid, responsive UI development. |
| **Data Layer** | **React Context** | Centralized data binding for database integration via Mongoose hooks. |

## 📦 Project Setup and Installation

### 1\. Prerequisites

  * Node.js (LTS version)
  * MongoDB Atlas or a local MongoDB instance
  * Git

### 2\. Getting Started

1.  **Clone the repository:**

    ```bash
    git clone [YOUR_REPO_URL]
    cd [PROJECT_NAME]
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Set Environment Variables:**
    Create a file named `.env.local` in the root directory and add your MongoDB connection string.

    ```bash
    # MongoDB Connection String for Mongoose
    MONGODB_URI="mongodb+srv://<user>:<password>@<cluster-name>/emzor_db?retryWrites=true&w=majority"
    ```

4.  **Run the development server:**

    ```bash
    npm run dev
    # or
    yarn dev
    ```

    The application will be accessible at `http://localhost:3000`.

-----

## 📁 Core Directory Structure

The prototype will follow the Next.js App Router structure, incorporating dedicated directories for Mongoose setup and custom React hooks.

```
/
├── app/
│   ├── (site)/
│   │   ├── about/
[cite_start]│   │   │   └── page.tsx      # [cite: 195]
│   │   ├── contact/
[cite_start]│   │   │   └── page.tsx      # [cite: 195]
│   │   ├── faqs/
[cite_start]│   │   │   └── page.tsx      # [cite: 211]
│   │   ├── services/
[cite_start]│   │   │   └── page.tsx      # [cite: 195]
│   │   ├── store/
[cite_start]│   │   │   └── page.tsx      # [cite: 195, 211] (Online Store)
[cite_start]│   │   └── page.tsx          # Home/Welcome Page [cite: 211]
│   ├── layout.tsx
│   └── globals.css
├── components/               # Reusable UI components
├── context/
│   └── DataBindingContext.tsx  # Central context for DB connection and Mongoose Hooks
├── database/
│   ├── models/
[cite_start]│   │   ├── Product.ts        # Drugs model [cite: 44]
[cite_start]│   │   ├── Customer.ts       # Customer/User model [cite: 85]
[cite_start]│   │   ├── Order.ts          # Purchase model [cite: 85]
[cite_start]│   │   └── FAQ.ts            # FAQs model [cite: 13]
│   └── connect.ts            # DB connection utility
├── hooks/                    # Mongoose/Data access via custom hooks
│   ├── useProducts.ts
│   ├── useCustomers.ts
│   └── ...
└── .env.local
```

-----

## 🧱 Data Model (Mongoose Schemas)

The prototype requires a minimum of four Mongoose models to handle the core data requirements identified in the project analysis.

### [cite\_start]1. Product (Drugs) Model [cite: 44]

Stores details about the pharmaceutical products.

```typescript
// database/models/Product.ts
interface IProduct {
  name: string;
  description: string;
  category: 'anti-malaria' | 'antibiotics' | 'vitamins' | 'other';
  price: number;
  inStock: boolean; [cite_start]// For drug storage status [cite: 43]
}
```

### [cite\_start]2. Customer Model [cite: 85]

Stores personal and contact information for customers.

```typescript
// database/models/Customer.ts
interface ICustomer {
  name: string;
  phone: string;
  address: string;
  email: string;
  nationality: string;
}
```

### [cite\_start]3. Order Model [cite: 85]

Records online purchases and payment details.

```typescript
// database/models/Order.ts
interface IOrder {
  customer: Schema.Types.ObjectId; // Reference to Customer
  items: { product: Schema.Types.ObjectId; quantity: number }[];
  totalAmount: number;
  modeOfPayment: string; [cite_start]// e.g., 'Credit Card', 'Bank Transfer' [cite: 85]
  status: 'Pending' | 'Shipped' | 'Delivered';
  orderDate: Date;
}
```

### [cite\_start]4. FAQ Model [cite: 13]

Stores frequently asked questions and their answers.

```typescript
// database/models/FAQ.ts
interface IFAQ {
  question: string;
  answer: string;
  category: string; // e.g., 'Ordering', 'Products', 'Services'
}
```

-----

## 🔗 Data Binding Strategy (Context and Hooks)

The prototype will bind the database integration using a central React Context and custom hooks, avoiding traditional Next.js API Routes for data fetching.

### 1\. DataBindingContext (`context/DataBindingContext.tsx`)

  * **Responsibility:** Manages the MongoDB connection status and provides the environment for Mongoose models to be accessed globally.
  * **Implementation Note:** The actual database connection logic (`database/connect.ts`) should be executed within a **Server Component** (e.g., the root `layout.tsx` or a dedicated provider) to ensure the connection is established only when needed, while the context will provide utility functions or state to the client-side. For this minimal prototype, we'll simulate the binding by importing and utilizing Mongoose in the hooks.

### 2\. Mongoose Hooks (`hooks/use*.ts`)

  * **Responsibility:** Contain the logic for CRUD (Create, Read, Update, Delete) operations using Mongoose models. These hooks should be defined and utilized in **Server Components** to interact directly with the database via Mongoose, adhering to the App Router's server-side data fetching pattern.

| Hook | Model | Example Functionality |
| :--- | :--- | :--- |
| `useProducts` | `Product` | `getProducts()`, `getProductById(id)` |
| `useCustomers` | `Customer` | `getCustomerByEmail(email)`, `createCustomer(data)` |
| `useOrders` | `Order` | `createOrder(data)`, `getOrdersByCustomer(id)` |
| `useFAQs` | `FAQ` | `getFAQs()` |

**Example of a Server-Side Hook (Next.js Server Component Context):**

```typescript
// hooks/useProducts.ts (Server-side compatible)
import Product from '../database/models/Product';
import connectDB from '../database/connect'; // Assumes a simple connection function

export async function getProducts() {
  await connectDB();
  [cite_start]// Fetch all drugs and medical consumables [cite: 13]
  const products = await Product.find({}).lean();
  return products;
}

// In app/store/page.tsx (Server Component):
// import { getProducts } from '../../hooks/useProducts';
// const products = await getProducts();
```