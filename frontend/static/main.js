function sortTableByColumn(table, column, asc = true) {
    const dirModifier = asc ? 1 : -1;
    const tBody = table.tBodies[0];
    const rows = Array.from(tBody.querySelectorAll("tr"));

    // Sort each row
    const sortedRows = rows.sort((a, b) => {
        const aColText = a.querySelector(`td:nth-child(${ column + 1 })`).textContent.trim();
        const bColText = b.querySelector(`td:nth-child(${ column + 1 })`).textContent.trim();

        return aColText > bColText ? (1 * dirModifier) : (-1 * dirModifier);
    });

    // Remove all existing TRs from the table
    while (tBody.firstChild) {
        tBody.removeChild(tBody.firstChild);
    }

    // Re-add the newly sorted rows
    tBody.append(...sortedRows);

    // Remember how the column is currently sorted
    table.querySelectorAll("th").forEach(th => th.classList.remove("th-sort-asc", "th-sort-desc"));
    table.querySelector(`th:nth-child(${ column + 1 })`).classList.toggle("th-sort-asc", asc);
    table.querySelector(`th:nth-child(${ column + 1 })`).classList.toggle("th-sort-desc", !asc);
}

document.querySelectorAll(".table-sortable th").forEach(headerCell => {
    headerCell.addEventListener("click", () => {
        const tableElement = headerCell.parentElement.parentElement.parentElement;
        const headerIndex = Array.prototype.indexOf.call(headerCell.parentElement.children, headerCell);
        const currentIsAsc = headerCell.classList.contains("th-sort-asc");

        sortTableByColumn(tableElement, headerIndex, !currentIsAsc);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // Demo Generation Form elements
    const formContainer = document.getElementById('demo-generation-form-container');
    const businessNamePlaceholder = document.getElementById('business-name-placeholder');
    const businessAddressPlaceholder = document.getElementById('business-address-placeholder');
    const businessPhonePlaceholder = document.getElementById('business-phone-placeholder');
    const businessCategoryPlaceholder = document.getElementById('business-category-placeholder');
    const businessNameInput = document.getElementById('business-name-input');
    const promptTextarea = document.getElementById('prompt-textarea');
    const cancelBtn = document.getElementById('cancel-generation-btn');
    const demoForm = document.getElementById('demo-generation-form');

    // Preview and loading elements
    const loadingIndicator = document.getElementById('loading-indicator');
    const previewContainer = document.getElementById('demo-preview-container');
    const previewContent = document.getElementById('demo-preview-content');
    const closePreviewBtn = document.getElementById('close-preview-btn');

    // "Generate Demo" buttons in the table
    const generateDemoButtons = document.querySelectorAll('.generate-demo-btn');

    generateDemoButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const row = event.target.closest('tr');
            const businessData = {
                name: row.dataset.name,
                address: row.dataset.address,
                phone: row.dataset.phone,
                category: row.dataset.category,
            };

            // Populate and show the form
            businessNamePlaceholder.textContent = businessData.name;
            businessAddressPlaceholder.textContent = businessData.address;
            businessPhonePlaceholder.textContent = businessData.phone;
            businessCategoryPlaceholder.textContent = businessData.category;
            businessNameInput.value = businessData.name;
            promptTextarea.value = `Create a modern, clean, and professional single-page website for a ${businessData.category.toLowerCase()} called "${businessData.name}" located at ${businessData.address}. The website should include a welcoming introduction, a section detailing their services, their phone number (${businessData.phone}) for inquiries, and a contact form. The design should be appropriate for a ${businessData.category.toLowerCase()}.`;
            formContainer.style.display = 'block';
            previewContainer.style.display = 'none'; // Hide previous preview
        });
    });

    // Cancel button
    cancelBtn.addEventListener('click', () => {
        formContainer.style.display = 'none';
    });

    // Form submission
    demoForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(demoForm);
        const prompt = formData.get('prompt');
        const businessName = formData.get('business-name');

        formContainer.style.display = 'none';
        loadingIndicator.style.display = 'block';

        fetch('/generate-demo', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                prompt: prompt,
                businessName: businessName,
            }),
        })
        .then(response => response.json())
        .then(data => {
            loadingIndicator.style.display = 'none';
            if (data.status === 'success') {
                previewContent.innerHTML = data.html;
                previewContainer.style.display = 'block';
            } else {
                alert(`Error: ${data.message}`);
            }
        })
        .catch(error => {
            loadingIndicator.style.display = 'none';
            console.error('Error:', error);
            alert('An unexpected error occurred. Please try again.');
        });
    });

    // Close preview button
    closePreviewBtn.addEventListener('click', () => {
        previewContainer.style.display = 'none';
    });
});
