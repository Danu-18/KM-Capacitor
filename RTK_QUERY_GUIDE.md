# RTK Query Complete Guide

## 📚 Table of Contents

1. [Overview](#overview)
2. [Quick Start (3 Steps)](#quick-start-3-steps)
3. [Step 1: Create API Slice](#step-1-create-api-slice)
4. [Step 2: Register API Slice](#step-2-register-api-slice)
5. [Step 3: Use in Components](#step-3-use-in-components)
6. [Common Patterns](#common-patterns)
7. [Best Practices](#best-practices)
8. [Troubleshooting](#troubleshooting)

---

## Quick Start (3 Steps)

**New to RTK Query?** Here's the simplest way to understand it:

### The 3 Steps:

1. **Create API File** → Tell RTK Query which API endpoints to use
2. **Register API** → Add it to Redux store (2 lines of code)
3. **Use in Component** → Call the hook and use the data

### Simple Example:

```javascript
// Step 1: Create redux/apis/myApi.js (see guide below for full example)
// Step 2: Register in redux/index.js (add 2 lines)
// Step 3: Use in component:

import { useGetItemsQuery } from "../../redux/apis/myApi";

function MyPage() {
	const { data, isLoading } = useGetItemsQuery();

	if (isLoading) return <div>Loading...</div>;

	return (
		<div>
			{(data || []).map((item) => (
				<div key={item.id}>{item.name}</div>
			))}
		</div>
	);
}
```

**That's it!** The data loads automatically when the page opens.

---

## Overview

### What is RTK Query?

RTK Query is a tool that helps you fetch data from your backend API (like getting user information, lists of items, etc.). Think of it as a smart helper that:

-   ✅ **Fetches data from your API** - Like calling your backend server to get information
-   ✅ **Remembers the data** - Saves it so you don't have to ask for it again (caching)
-   ✅ **Tells you when it's loading** - Shows loading spinner while waiting for data
-   ✅ **Handles errors** - Shows error messages if something goes wrong
-   ✅ **Updates automatically** - When data changes, your page updates too

### The Most Important Rule

**Use RTK Query data directly in your components - don't copy it to `useState`!**

**Why?** Because RTK Query already handles everything automatically. Copying it to `useState` causes problems and is unnecessary work.

---

## Step 1: Create API Slice

### 1.1 Create New API File

**Step 1**: Go to the `redux/apis/` folder in your project

**Step 2**: Create a new file (for example: `exampleApi.js`)

**File location**: `redux/apis/exampleApi.js`

**What is an API slice?** It's just a file that tells RTK Query:

-   Which API endpoints to call
-   How to format the requests
-   How to handle the responses

```javascript
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SERVER_URL } from "../../global/env";

const base_url = SERVER_URL;

/**
 * Example API Slice
 *
 * This demonstrates how to create a new RTK Query API slice
 */
const exampleApi = createApi({
	// Give your API a unique name (like a nickname)
	// This helps RTK Query organize things in the background
	reducerPath: "exampleApi",

	// ============================================
	// Base Query Configuration
	// ============================================
	// This is like setting up the "defaults" for all your API calls
	// Everything below applies to ALL endpoints in this file
	baseQuery: fetchBaseQuery({
		// Your API server address (like: http://192.168.18.51:8000/api/v1)
		baseUrl: base_url,

		// ============================================
		// Prepare Headers (For Authentication)
		// ============================================
		// This runs BEFORE every API request
		// It's like adding your ID card to every request so the server knows who you are
		//
		// Do you need this? Only if your API requires login/authentication
		// If your API doesn't need login, you can remove this entire prepareHeaders section
		//
		prepareHeaders: (headers, { getState }) => {
			// Get the login token from Redux store (where we saved it when user logged in)
			const token =
				getState().authApi?.mutations?.loginDetails?.data?.data
					?.access_token;

			// If we have a token, add it to the request headers
			// This is like showing your ID card
			if (token) {
				headers.set("Authorization", `Bearer ${token}`);
			}

			// Send the headers back (with or without token)
			return headers;
		},
	}),

	// ============================================
	// API Endpoints
	// ============================================
	// This is where you define all your API calls
	// Think of each endpoint as a different "question" you can ask your server
	//
	endpoints: (builder) => ({
		// ============================================
		// GET Endpoint Example (Getting a List)
		// ============================================
		// This endpoint gets a list of items from your server
		// Like asking: "Hey server, give me all the items"
		//
		getItems: builder.query({
			// Transform Response - Optional but often needed
			// Sometimes your API returns data in a weird format like:
			// { data: { items: [...] } }
			// But you just want the items array
			// This function "cleans up" the response before saving it
			transformResponse: (response, meta, arg) => {
				// Example: Your API returns { data: { items: [...] } }
				// But you want just the items array
				return response.data.items;

				// Or if your API returns { data: [...] } and you want just the array:
				// return response.data;
			},

			// Build the API Request
			// This tells RTK Query: "When someone calls this endpoint, make this API call"
			query: (params) => {
				// 'params' is whatever you pass when using the hook
				// Examples:
				// - No params: useGetItemsQuery() → params is undefined
				// - Single value: useGetItemsQuery(123) → params is 123
				// - Object: useGetItemsQuery({ page: 1 }) → params is { page: 1 }

				return {
					url: "/items", // The API endpoint path (added to baseUrl)
					method: "GET", // HTTP method (GET = read data, POST = create, etc.)
				};
			},

			// Optional: How long to keep data in memory
			// After 60 seconds of not being used, RTK Query will forget it
			// This saves memory
			keepUnusedDataFor: 60,
		}),

		// ============================================
		// GET with Parameters Example (Getting One Item)
		// ============================================
		// This endpoint gets ONE specific item by its ID
		// Like asking: "Hey server, give me item number 123"
		//
		getItemById: builder.query({
			// Clean up the response (get just the data part)
			transformResponse: (response) => response.data,

			// Build the request
			// itemId is the parameter you pass when using the hook
			// Example: useGetItemByIdQuery(123) → itemId will be 123
			query: (itemId) => {
				return {
					url: `/items/${itemId}`, // URL becomes: /items/123
					method: "GET",
				};
			},
		}),

		// ============================================
		// POST Endpoint Example (Creating New Data)
		// ============================================
		// Mutations are for CHANGING data (create, update, delete)
		// Queries are for READING data (get, list)
		//
		// This endpoint creates a new item
		// Like saying: "Hey server, create this new item for me"
		//
		createItem: builder.mutation({
			// Build the request
			// newItem is the data you want to create
			// Example: { name: "New Item", price: 100 }
			query: (newItem) => {
				return {
					url: "/items", // Where to send the request
					method: "POST", // POST = create new
					body: newItem, // The data to send (the new item info)
				};
			},

			// Optional: Refresh the list after creating
			// After creating a new item, automatically refresh the items list
			// This uses "tags" - you'll learn about this later
			// For now, you can skip this if you want
			invalidatesTags: ["Items"],
		}),

		// ============================================
		// PUT/PATCH Endpoint Example
		// ============================================
		updateItem: builder.mutation({
			query: ({ id, ...updates }) => {
				return {
					url: `/items/${id}`,
					method: "PUT", // or "PATCH"
					body: updates,
				};
			},
		}),

		// ============================================
		// DELETE Endpoint Example
		// ============================================
		deleteItem: builder.mutation({
			query: (itemId) => {
				return {
					url: `/items/${itemId}`,
					method: "DELETE",
				};
			},
		}),
	}),
});

// ============================================
// Export Hooks (These are what you use in components)
// ============================================
// RTK Query automatically creates React hooks from your endpoint names
//
// How it works:
// - Endpoint name: "getItems" → Hook name: "useGetItemsQuery"
// - Endpoint name: "getItemById" → Hook name: "useGetItemByIdQuery"
// - Endpoint name: "createItem" → Hook name: "useCreateItemMutation"
//
// You'll use these hooks in your React components to fetch/update data
//
export const {
	useGetItemsQuery, // Use this in components to get list of items
	useGetItemByIdQuery, // Use this to get one specific item
	useCreateItemMutation, // Use this to create a new item
	useUpdateItemMutation, // Use this to update an existing item
	useDeleteItemMutation, // Use this to delete an item
} = exampleApi;

// Export the API slice itself
// This is needed so we can register it in redux/index.js
export { exampleApi };
```

---

## Step 2: Register API Slice

### What does "register" mean?

After creating your API file, you need to "register" it with Redux. This is like telling Redux: "Hey, I have a new API that you should know about!"

### 2.1 Add to Redux Store

**File**: `redux/index.js`

**Step 1**: Open the file `redux/index.js`

**Step 2**: Import your new API at the top (with the other imports)

```javascript
import { combineReducers } from "@reduxjs/toolkit";

// Import existing APIs
import { authApi } from "./apis/authApi";
import { sliderApi } from "./apis/sliderApi";
// ... other imports

// ✅ STEP 1: Import your new API slice
// Add this line with the other imports
import { exampleApi } from "./apis/exampleApi";
```

**Step 3**: Add your API to the reducer list (this tells Redux to store the data)

```javascript
// Root reducer - combines all API slices
// This is like a list of all your APIs
const appReducer = combineReducers({
	[authApi.reducerPath]: authApi.reducer,
	[sliderApi.reducerPath]: sliderApi.reducer,
	// ... other reducers

	// ✅ STEP 2: Add your new API reducer
	// Add this line in the list above
	[exampleApi.reducerPath]: exampleApi.reducer,
});
```

**Step 4**: Add your API to the middleware list (this makes the API calls work)

```javascript
// Middleware array - needed for RTK Query to work
// This is like a list of "helpers" that process API calls
export const appMiddlewares = [
	authApi.middleware,
	sliderApi.middleware,
	// ... other middlewares

	// ✅ STEP 3: Add your new API middleware
	// Add this line in the list above
	exampleApi.middleware,
];
```

**That's it!** Your API is now registered and ready to use in any component.

---

## Step 3: Use in Components

### 3.1 Using Query Hooks (GET requests - Reading Data)

**Where to use**: Any React component (pages, components, etc.)

**File example**: `pages/example/index.js` or any component file

```javascript
// Step 1: Import the hook you created
import {
	useGetItemsQuery,
	useGetItemByIdQuery,
} from "../../redux/apis/exampleApi";

export default function ExamplePage() {
	// ============================================
	// Basic Query Usage - Getting a List
	// ============================================
	// When you use this hook, RTK Query automatically:
	// 1. Fetches data when the component loads
	// 2. Shows loading state while waiting
	// 3. Saves the data (caches it)
	// 4. Updates your component when data arrives
	//
	// The hook returns an object with useful information:
	const {
		data, // The actual data from API (undefined at first, then has data)
		isLoading, // true = still loading (first time)
		isFetching, // true = loading (any time, including refresh)
		isError, // true = something went wrong
		error, // The error message/details
		refetch, // Function to refresh the data manually
	} = useGetItemsQuery();

	// That's it! Now you can use 'data' in your component

	// ============================================
	// Query with Parameters (Getting One Item)
	// ============================================
	// Sometimes you need to pass information to the API
	// Like: "Get me item number 123"
	//
	const itemId = 123; // The ID of the item you want
	const {
		data: item, // The item data
		isLoading: isLoadingItem, // Loading state for this specific query
	} = useGetItemByIdQuery(itemId); // Pass the ID here

	// ============================================
	// Conditional Fetching (Only Fetch When Needed)
	// ============================================
	// Sometimes you only want to fetch if a condition is true
	// Example: Only fetch item details if user selected an item
	//
	const shouldFetch = itemId ? true : false; // Only fetch if itemId exists

	const { data: conditionalData } = useGetItemByIdQuery(itemId, {
		skip: !shouldFetch, // skip: true means "don't fetch"
		// If shouldFetch is false, skip is true, so no API call happens
	});

	// ============================================
	// Render Component
	// ============================================
	// IMPORTANT: Use 'data' directly - don't copy it to useState!
	//
	// Why? Because RTK Query already handles updates automatically.
	// When data changes, your component will re-render automatically.
	// Copying to useState is unnecessary and causes problems.
	//

	// Show loading spinner while waiting for data
	if (isLoading) {
		return <div>Loading...</div>;
	}

	// Show error message if something went wrong
	if (isError) {
		return <div>Error: {error.message}</div>;
	}

	// Show the actual data
	return (
		<div>
			{/* 
				Use || [] to make sure we always have an array
				If data is undefined, use empty array instead
				This prevents errors when trying to use .map()
			*/}
			{(data || []).map((item) => (
				<div key={item.id}>{item.name}</div>
			))}
		</div>
	);
}
```

### 3.2 Using Mutation Hooks (POST/PUT/DELETE - Changing Data)

**What are mutations?** They're for changing data (create, update, delete)
**What are queries?** They're for reading data (get, list)

```javascript
// Step 1: Import the mutation hooks
import {
	useCreateItemMutation,
	useUpdateItemMutation,
	useDeleteItemMutation,
} from "../../redux/apis/exampleApi";

export default function ItemForm() {
	// ============================================
	// Mutation Hook Usage
	// ============================================
	// Mutations return an array with 2 things:
	// [0] = The function to call (like createItem)
	// [1] = Status info (isLoading, error, etc.)
	//
	// Example: const [createItem, { isLoading }] = useCreateItemMutation();
	//          createItem() = function to call
	//          isLoading = true/false (is it currently creating?)
	//
	const [createItem, { isLoading: isCreating }] = useCreateItemMutation();
	const [updateItem, { isLoading: isUpdating }] = useUpdateItemMutation();
	const [deleteItem, { isLoading: isDeleting }] = useDeleteItemMutation();

	// ============================================
	// Handle Form Submit (Creating New Item)
	// ============================================
	// This function runs when user submits the form
	const handleSubmit = async (formData) => {
		try {
			// Call the mutation (createItem is the function from the hook)
			// .unwrap() converts it to a regular promise (easier to use)
			const result = await createItem(formData).unwrap();

			// If we get here, it worked!
			// 'result' contains whatever the API returned
			console.log("Item created:", result);

			// Show success message to user
			alert("Item created successfully!");
		} catch (error) {
			// If we get here, something went wrong
			// Show error message to user
			console.error("Error creating item:", error);
			alert("Failed to create item");
		}
	};

	// ============================================
	// Update Example
	// ============================================
	const handleUpdate = async (id, updates) => {
		try {
			await updateItem({ id, ...updates }).unwrap();
			alert("Item updated!");
		} catch (error) {
			console.error("Update failed:", error);
		}
	};

	// ============================================
	// Delete Example
	// ============================================
	const handleDelete = async (id) => {
		if (confirm("Are you sure?")) {
			try {
				await deleteItem(id).unwrap();
				alert("Item deleted!");
			} catch (error) {
				console.error("Delete failed:", error);
			}
		}
	};

	return (
		<form onSubmit={handleSubmit}>
			{/* Form fields */}
			<button type="submit" disabled={isCreating}>
				{isCreating ? "Creating..." : "Create Item"}
			</button>
		</form>
	);
}
```

---

## Common Patterns

### Pattern 1: Query with Skip Token (Conditional Fetch)

```javascript
import { skipToken } from "@reduxjs/toolkit/query/react";

export default function ItemDetails({ itemId }) {
	// Only fetch if itemId exists
	const { data, isLoading } = useGetItemByIdQuery(
		itemId ?? skipToken // skipToken prevents fetch if itemId is null/undefined
	);

	if (!itemId) {
		return <div>Please select an item</div>;
	}

	// ... rest of component
}
```

### Pattern 2: Using Multiple Queries in One Page

**When to use**: Your page needs data from multiple API endpoints

**Example**: Dashboard showing items, users, and statistics

```javascript
export default function Dashboard() {
	// You can use as many queries as you need - they all work at the same time
	// Each one fetches independently and doesn't affect the others
	const { data: items } = useGetItemsQuery();
	const { data: users } = useGetUsersQuery();
	const { data: stats } = useGetStatsQuery();

	return (
		<div>
			{/* Each component gets its own data */}
			<ItemsList data={items || []} />
			<UsersList data={users || []} />
			<StatsDisplay data={stats || []} />
		</div>
	);
}
```

### Pattern 3: Refresh Button (Manually Update Data)

**When to use**: User clicks a "Refresh" button to get latest data

**Example**: User wants to see if new items were added

```javascript
export default function DataDisplay() {
	const { data, refetch, isFetching } = useGetItemsQuery();

	return (
		<div>
			{/* 
				refetch() = function to manually refresh the data
				isFetching = true when refreshing (so we can show "Refreshing..." text)
			*/}
			<button onClick={() => refetch()} disabled={isFetching}>
				{isFetching ? "Refreshing..." : "Refresh Data"}
			</button>
			{/* Display data */}
		</div>
	);
}
```

### Pattern 4: Auto-Refresh (Polling)

**When to use**: You want data to update automatically every few seconds

**Example**: Live scoreboard, chat messages, real-time updates

```javascript
export default function LiveData() {
	// Automatically refresh every 5 seconds
	// pollingInterval = how many milliseconds to wait between refreshes
	// 5000 = 5 seconds (1000 = 1 second)
	const { data } = useGetItemsQuery(undefined, {
		pollingInterval: 5000, // Refetch every 5 seconds
	});

	return <div>{/* Display data */}</div>;
}
```

### Pattern 5: Auto-Refresh List After Creating New Item

**When to use**: After creating/updating/deleting, you want the list to refresh automatically

**Example**: User creates a new item, and the items list updates automatically

**How it works**: Uses "tags" to connect queries and mutations

```javascript
// In your API slice
const exampleApi = createApi({
	// ... base config

	// Step 1: Define tag types (like categories for your data)
	tagTypes: ["Items"],

	endpoints: (builder) => ({
		// Step 2: Mark queries with tags
		getItems: builder.query({
			query: () => "/items",
			providesTags: ["Items"], // This query "provides" the "Items" tag
		}),

		// Step 3: Invalidate tags after mutations
		createItem: builder.mutation({
			query: (newItem) => ({
				url: "/items",
				method: "POST",
				body: newItem,
			}),
			invalidatesTags: ["Items"], // After creating, refresh all queries with "Items" tag
			// This automatically refreshes getItems query!
		}),
	}),
});
```

---

## Best Practices

### ✅ DO (Good Practices):

1. **Use data directly** - Don't copy to `useState`

    ```javascript
    // ✅ GOOD - Simple and works perfectly
    const { data } = useGetItemsQuery();
    <Component items={data || []} />;

    // ❌ BAD - Unnecessary and causes problems
    const [items, setItems] = useState([]);
    useEffect(() => {
    	if (data) setItems(data); // Don't do this!
    }, [data]);
    ```

2. **Use `|| []` fallback** for arrays (prevents crashes)

    ```javascript
    // If data is undefined, use empty array instead
    <List items={data || []} />
    ```

3. **Use `skip` option** when you don't always want to fetch

    ```javascript
    // Only fetch if id exists
    useGetItemQuery(id, { skip: !id });
    ```

4. **Always handle loading and error states**

    ```javascript
    // Show loading spinner while waiting
    if (isLoading) return <Loader />;

    // Show error message if something went wrong
    if (isError) return <Error />;
    ```

5. **Use `unwrap()` for mutations** (makes error handling easier)
    ```javascript
    try {
    	// .unwrap() converts it to a regular promise
    	const result = await createItem(data).unwrap();
    	// If we get here, it worked!
    } catch (error) {
    	// If we get here, something went wrong
    	console.error(error);
    }
    ```

### ❌ DON'T (Common Mistakes):

1. **Don't copy RTK Query data to useState** (causes bugs!)

    ```javascript
    // ❌ BAD - This causes infinite loops and other problems
    const [items, setItems] = useState([]);
    useEffect(() => {
    	setItems(data); // Don't do this!
    }, [data]);

    // ✅ GOOD - Just use data directly
    const { data } = useGetItemsQuery();
    ```

2. **Don't use `useSelector` to access RTK Query cache directly**

    ```javascript
    // ❌ BAD - Too complicated and error-prone
    const items = useSelector((state) => state.api.queries["getItems()"]?.data);

    // ✅ GOOD - Simple and works perfectly
    const { data: items } = useGetItemsQuery();
    ```

3. **Don't forget to check if data exists** (prevents crashes)

    ```javascript
    // ❌ BAD - Will crash if data is undefined
    const { data } = useGetItemsQuery();
    data.map(...) // Error! data might be undefined

    // ✅ GOOD - Safe, won't crash
    const { data } = useGetItemsQuery();
    (data || []).map(...) // If data is undefined, use empty array
    ```

---

## Troubleshooting

### Problem: Component not re-rendering when data changes

**Solution**: Make sure you're using the hook directly, not copying to state.

### Problem: Infinite loop

**Solution**: Don't copy RTK Query data to `useState` with `useEffect`.

### Problem: Data is undefined

**Solution**:

-   Check if query is being skipped
-   Use `|| []` or `|| null` fallback
-   Check API response structure in `transformResponse`

### Problem: Cache not updating

**Solution**:

-   Use `refetch()` to manually refresh
-   Check `keepUnusedDataFor` setting
-   Use cache invalidation with tags

### Problem: Auth token not being sent

**Solution**:

-   Check `prepareHeaders` in baseQuery
-   Verify token path in Redux store
-   Check if token exists: `getState().authApi?.mutations?.loginDetails?.data?.data?.access_token`

---

## Quick Reference

### What You Get from Query Hooks

When you use a query hook, you get an object with these properties:

```javascript
const {
	data, // The actual data (undefined at first, then has data)
	isLoading, // true = still loading (first time only)
	isFetching, // true = loading (any time, including refresh)
	isError, // true = something went wrong
	error, // The error message/details
	refetch, // Function to refresh data manually
} = useGetItemsQuery();
```

### What You Get from Mutation Hooks

When you use a mutation hook, you get an array with 2 things:

```javascript
const [
	createItem, // The function to call (like: createItem(newData))
	{
		data, // Response data (after mutation completes)
		isLoading, // true = currently creating/updating/deleting
		isError, // true = something went wrong
		error, // Error message/details
	},
] = useCreateItemMutation();
```

### Common Options (Optional Settings)

You can pass these options to customize how the query works:

```javascript
useGetItemsQuery(params, {
	skip: false, // true = don't fetch (skip the API call)
	pollingInterval: 0, // Auto-refresh every X milliseconds (0 = off)
	refetchOnMountOrArgChange: true, // Refresh when component loads or params change
	refetchOnFocus: false, // Refresh when user clicks back to browser tab
	refetchOnReconnect: false, // Refresh when internet reconnects
});
```

---

## Complete Example: Full CRUD (Create, Read, Update, Delete)

### What is CRUD?

-   **Create** = Add new items (POST)
-   **Read** = Get items (GET)
-   **Update** = Change existing items (PUT/PATCH)
-   **Delete** = Remove items (DELETE)

### API Slice Example

```javascript
// redux/apis/itemsApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SERVER_URL } from "../../global/env";

const itemsApi = createApi({
	reducerPath: "itemsApi",

	// Base configuration (same as before)
	baseQuery: fetchBaseQuery({
		baseUrl: SERVER_URL,
		prepareHeaders: (headers, { getState }) => {
			const token =
				getState().authApi?.mutations?.loginDetails?.data?.data
					?.access_token;
			if (token) headers.set("Authorization", `Bearer ${token}`);
			return headers;
		},
	}),

	// Define tags for cache invalidation (optional but useful)
	tagTypes: ["Items"],

	endpoints: (builder) => ({
		// GET - Read all items
		getItems: builder.query({
			query: () => "/items",
			providesTags: ["Items"], // Mark this query with "Items" tag
			transformResponse: (response) => response.data,
		}),

		// GET - Read one item by ID
		getItemById: builder.query({
			query: (id) => `/items/${id}`,
			providesTags: (result, error, id) => [{ type: "Items", id }],
			transformResponse: (response) => response.data,
		}),

		// POST - Create new item
		createItem: builder.mutation({
			query: (newItem) => ({
				url: "/items",
				method: "POST",
				body: newItem,
			}),
			invalidatesTags: ["Items"], // After creating, refresh all "Items" queries
		}),

		// PUT - Update existing item
		updateItem: builder.mutation({
			query: ({ id, ...updates }) => ({
				url: `/items/${id}`,
				method: "PUT",
				body: updates,
			}),
			invalidatesTags: (result, error, { id }) => [{ type: "Items", id }],
		}),

		// DELETE - Remove item
		deleteItem: builder.mutation({
			query: (id) => ({
				url: `/items/${id}`,
				method: "DELETE",
			}),
			invalidatesTags: ["Items"], // After deleting, refresh the list
		}),
	}),
});

// Export hooks (these are what you use in components)
export const {
	useGetItemsQuery, // Get list of items
	useGetItemByIdQuery, // Get one item
	useCreateItemMutation, // Create new item
	useUpdateItemMutation, // Update item
	useDeleteItemMutation, // Delete item
} = itemsApi;

export { itemsApi };
```

### Component Usage Example

```javascript
// pages/items/index.js
import {
	useGetItemsQuery,
	useDeleteItemMutation,
} from "../../redux/apis/itemsApi";

export default function ItemsPage() {
	// Get list of items
	const { data: items, isLoading } = useGetItemsQuery();

	// Get delete function
	const [deleteItem] = useDeleteItemMutation();

	// Handle delete button click
	const handleDelete = async (id) => {
		// Ask user to confirm
		if (confirm("Delete this item?")) {
			try {
				// Call the delete mutation
				await deleteItem(id).unwrap();
				// If we get here, it worked!
			} catch (error) {
				// If we get here, something went wrong
				alert("Delete failed");
			}
		}
	};

	// Show loading spinner while fetching
	if (isLoading) return <div>Loading...</div>;

	// Show the items
	return (
		<div>
			{(items || []).map((item) => (
				<div key={item.id}>
					{item.name}
					<button onClick={() => handleDelete(item.id)}>
						Delete
					</button>
				</div>
			))}
		</div>
	);
}
```

---

## Summary Checklist

When creating a new API endpoint:

-   [ ] Create API slice file in `redux/apis/`
-   [ ] Define endpoints (query for GET, mutation for POST/PUT/DELETE)
-   [ ] Export hooks from API slice
-   [ ] Register reducer in `redux/index.js`
-   [ ] Register middleware in `redux/index.js`
-   [ ] Use hooks directly in components (no useState)
-   [ ] Use `|| []` fallback for arrays
-   [ ] Handle loading/error states
-   [ ] Use `skip` for conditional fetching

---

**That's it!** You now know how to use RTK Query from start to finish. 🎉
