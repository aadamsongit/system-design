const searchInput = document.getElementById("search")
const results = document.getElementById("results")

const users = ["cat", "car", "cart", "dog", "dove"];

let searchInputValue = searchInput.value;

// listen for change on input and update the value of the input

let timeoutId

// listen for currently scheduled timeout

let currentRequestId = 0;

searchInput.addEventListener("input", (event) => {
	console.log("Event fired")

	searchInputValue = event.target.value
	console.log("New inputValue:", searchInputValue);

	if (timeoutId) 
	  { clearTimeout(timeoutId); console.log("Timeout has been cancelled."); }

	timeoutId = setTimeout(async () => {
  	console.log("TIMEOUT: callback fired for", searchInputValue);

  	currentRequestId++;
  	const requestId = currentRequestId;

 	console.log("REQUEST: starting", { query: searchInputValue, requestId });

  	await fakeFetchUsers(searchInputValue);
	}, 3000);

console.log("DEBOUNCE: new timeout scheduled", timeoutId);

});

// Async function to handle the API request
async function fetchAPIData(query, requestId) {
    const apiUrl = `https://jsonplaceholder.typicode.com/users/${query}`; // Example API endpoint
	console.log("FETCH: entered function", { query, requestId });

    try {
        // Await the fetch call, which returns a Promise
        const response = await fetch(apiUrl);
	console.log("FETCH: response received", { query, requestId, status: response.status });

        // Check if the request was successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Await the response.json() call, which also returns a Promise
        const data = await response.json();

	if (requestId !== currentRequestId) {
	console.log("STALE: ignoring response", { requestId, currentRequestId });
		return
	}

        // Display the data in the UI
	console.log("UI: updating results", { requestId });
        results.textContent = JSON.stringify(data, null, 2);

    } catch (error) {
        // Handle any errors that occurred during the fetch operation
        results.textContent = `Could not get API data: ${error.message}`;
        console.error(error);
    }

}

function fakeFetchUsers(query) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(users.filter(user => user.includes(query)));
    }, 800);
  });
}