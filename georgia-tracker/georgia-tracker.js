document.getElementById('seizureForm').addEventListener('submit', async function(event) {
    event.preventDefault(); // Prevent the default form submission

    // Get form values
    const severity = document.getElementById('severity').value;
    const duration = document.getElementById('duration').value;
    const food = document.getElementById('food').value;
    const notes = document.getElementById('notes').value;

    // Create a seizure object
    const seizure = {
        severity: severity,
        duration: duration,
        food: food,
        notes: notes
    };
    console.log('Submitting seizure:', seizure);

    // await fetch('/api/georgia', {
    await fetch('http://localhost:3000/georgia', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(seizure)
    });
    console.log('Seizure recorded:', seizure);
});
