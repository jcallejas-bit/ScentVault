
// Remove a fragrance from the collection
function removeFragrance(fragrances, index) {

    if (!Number.isInteger(index) || index < 0 || index >= fragrances.length) {
        return fragrances;
    }

    return fragrances.filter(function(fragrance, currentIndex) {
        return currentIndex !== index;
    });
}

// Save fragrances using the provided storage
function saveFragrances(fragrances, storage) {
    storage.setItem("fragrances", JSON.stringify(fragrances));
}

// Check if the user confirms fragrance deletion
function confirmDeletion(confirmFunction) {
    return confirmFunction("Are you sure you want to delete this fragrance?");
}
