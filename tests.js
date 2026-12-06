
const testResults = document.getElementById("test-results");

// Run an individual test
function runTest(testName, testFunction) {

    const result = document.createElement("p");

    try {
        testFunction();
        result.textContent = "PASS: " + testName;
        result.style.color = "green";

    } catch (error) {
        result.textContent = "FAIL: " + testName;
        result.style.color = "red";
    }

    testResults.appendChild(result);
}

// Test 1: Successfully delete a fragrance
runTest("Delete a fragrance", function() {

    const fragrances = [
        { name: "Sauvage" },
        { name: "Bleu de Chanel" }
    ];

    const updatedFragrances = removeFragrance(fragrances, 0);

    if (updatedFragrances.length !== 1 ||
        updatedFragrances[0].name !== "Bleu de Chanel") {
        throw new Error("Fragrance was not deleted correctly");
    }
});

// Test 2: Reject an invalid deletion index
runTest("Handle invalid deletion index", function() {

    const fragrances = [
        { name: "Sauvage" }
    ];

    const updatedFragrances = removeFragrance(fragrances, 5);

    if (updatedFragrances.length !== 1) {
        throw new Error("Invalid deletion changed the collection");
    }
});

// Test 3: Save fragrances to storage
runTest("Save fragrances to storage", function() {

    let savedData = "";

    const testStorage = {
        setItem: function(key, value) {
            if (key !== "fragrances") {
                throw new Error("Incorrect storage key");
            }

            savedData = value;
        }
    };

    const fragrances = [
        { name: "Sauvage" }
    ];

    saveFragrances(fragrances, testStorage);

    const savedFragrances = JSON.parse(savedData);

    if (savedFragrances[0].name !== "Sauvage") {
        throw new Error("Fragrance was not saved correctly");
    }
});

// Test 4: Cancel fragrance deletion

runTest("Cancel fragrance deletion", function() {

    const confirmed = confirmDeletion(function() {
        return false;
    });

    if (confirmed !== false) {
        throw new Error("Deletion was not cancelled");
    }

});

// Test 5: Confirm fragrance deletion

runTest("Confirm fragrance deletion", function() {

    const confirmed = confirmDeletion(function() {
        return true;
    });

    if (confirmed !== true) {
        throw new Error("Deletion was not confirmed");
    }

});
