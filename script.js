// L.U.M.I.A - Liability & Underwriting Management Insurance Assistant
// Main JavaScript functionality

// Global variables
let currentClients = [];
let currentPage = 'welcome';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Setup navigation
    setupNavigation();
    
    // Load saved clients
    loadClients();
    
    // Update dashboard
    updateDashboard();
    
    // Setup form handlers
    setupFormHandlers();
    
    // Setup modal handlers
    setupModal();
    
    // Show welcome page
    showPage('welcome');
}

function setupNavigation() {
    // Nav toggle for mobile
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
            
            // Close mobile menu
            if (navMenu) {
                navMenu.classList.remove('active');
            }
        });
    });
}

function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageName);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageName;
        
        // Update navigation active state
        updateNavigationActive(pageName);
        
        // Page-specific setup
        if (pageName === 'current-client') {
            loadClientSelects();
        } else if (pageName === 'dashboard') {
            updateDashboard();
        } else if (pageName === 'coverage-recommendations') {
            loadClientSelects();
        }
    }
}

function updateNavigationActive(activePage) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === activePage) {
            link.classList.add('active');
        }
    });
}

function setupFormHandlers() {
    // New Client Form
    const newClientForm = document.getElementById('new-client-form');
    if (newClientForm) {
        newClientForm.addEventListener('submit', handleNewClient);
    }
    
    // Update Client Form
    const updateClientForm = document.getElementById('update-client-form');
    if (updateClientForm) {
        updateClientForm.addEventListener('submit', handleUpdateClient);
    }
    
    // Asset Calculator Form
    const assetForm = document.getElementById('asset-calculator-form');
    if (assetForm) {
        assetForm.addEventListener('submit', handleAssetCalculation);
    }
    
    // Liability Assessment Form
    const liabilityForm = document.getElementById('liability-form');
    if (liabilityForm) {
        liabilityForm.addEventListener('submit', handleLiabilityAssessment);
    }
    
    // Coverage Recommendations Form
    const coverageForm = document.getElementById('coverage-form');
    if (coverageForm) {
        coverageForm.addEventListener('submit', handleCoverageRecommendations);
    }
    
    // Current Client Select
    const clientSelect = document.getElementById('current-client-select');
    if (clientSelect) {
        clientSelect.addEventListener('change', handleClientSelect);
    }
    
    // Coverage Client Select
    const coverageClientSelect = document.getElementById('coverage-client-select');
    if (coverageClientSelect) {
        coverageClientSelect.addEventListener('change', handleCoverageClientSelect);
    }
    
    // Safety score display
    const safetyScore = document.getElementById('safety-score');
    if (safetyScore) {
        safetyScore.addEventListener('input', function() {
            document.getElementById('safety-score-display').textContent = this.value;
        });
    }
}

function setupModal() {
    const modal = document.getElementById('modal');
    const closeBtn = document.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
}

function showModal(title, message) {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    
    if (modal && modalTitle && modalMessage) {
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        modal.style.display = 'block';
    }
}

function closeModal() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Client Management Functions
function handleNewClient(e) {
    e.preventDefault();
    
    try {
        const clientData = {
            name: document.getElementById('new-client-name')?.value || '',
            email: document.getElementById('new-client-email')?.value || '',
            phone: document.getElementById('new-client-phone')?.value || '',
            address: document.getElementById('new-client-address')?.value || '',
            propertyValue: document.getElementById('new-property-value')?.value || '0',
            propertyType: document.getElementById('new-property-type')?.value || '',
            propertyAge: document.getElementById('new-property-age')?.value || '0',
            claimsHistory: document.getElementById('new-claims-history')?.value || '',
            safetyFeatures: getCheckedValues('new-client-form', 'checkbox-input')
        };
        
        // Validate required fields
        if (!clientData.name || !clientData.email || !clientData.phone || !clientData.address) {
            showModal('Error', 'Please fill in all required client information fields.');
            return;
        }
        
        if (!clientData.propertyValue || !clientData.propertyType || !clientData.propertyAge) {
            showModal('Error', 'Please fill in all property information fields.');
            return;
        }
        
        if (!clientData.claimsHistory) {
            showModal('Error', 'Please select the claims history.');
            return;
        }
        
        // Add timestamp and generate ID
        clientData.id = Date.now().toString();
        clientData.createdAt = new Date().toISOString();
        
        // Save client
        currentClients.push(clientData);
        saveClients();
        
        // Reset form and show success
        document.getElementById('new-client-form').reset();
        showModal('Success', 'Client information saved successfully!');
        
        // Update dashboard
        updateDashboard();
        
    } catch (error) {
        console.error('Error saving client:', error);
        showModal('Error', 'Failed to save client information. Please try again.');
    }
}

function handleUpdateClient(e) {
    e.preventDefault();
    
    try {
        const clientName = document.getElementById('current-client-select')?.value;
        if (!clientName) {
            showModal('Error', 'Please select a client to update.');
            return;
        }
        
        const clientIndex = currentClients.findIndex(client => client.name === clientName);
        if (clientIndex === -1) {
            showModal('Error', 'Client not found.');
            return;
        }
        
        const updatedData = {
            ...currentClients[clientIndex],
            name: document.getElementById('update-client-name')?.value || '',
            email: document.getElementById('update-client-email')?.value || '',
            phone: document.getElementById('update-client-phone')?.value || '',
            address: document.getElementById('update-client-address')?.value || '',
            propertyValue: document.getElementById('update-property-value')?.value || '0',
            propertyType: document.getElementById('update-property-type')?.value || '',
            propertyAge: document.getElementById('update-property-age')?.value || '0',
            claimsHistory: document.getElementById('update-claims-history')?.value || '',
            safetyFeatures: getCheckedValues('update-client-form', 'checkbox-input'),
            updatedAt: new Date().toISOString()
        };
        
        // Validate required fields
        if (!updatedData.name || !updatedData.email || !updatedData.phone || !updatedData.address) {
            showModal('Error', 'Please fill in all required client information fields.');
            return;
        }
        
        // Update client
        currentClients[clientIndex] = updatedData;
        saveClients();
        
        showModal('Success', 'Client information updated successfully!');
        showPage('current-client');
        
    } catch (error) {
        console.error('Error updating client:', error);
        showModal('Error', 'Failed to update client information. Please try again.');
    }
}

function handleClientSelect(e) {
    const clientName = e.target.value;
    const updateForm = document.getElementById('update-client-form');
    const clientInfo = document.getElementById('client-info');
    
    if (!clientName) {
        if (updateForm) updateForm.style.display = 'none';
        if (clientInfo) clientInfo.style.display = 'none';
        return;
    }
    
    const client = currentClients.find(c => c.name === clientName);
    if (client) {
        // Populate update form
        document.getElementById('update-client-name').value = client.name || '';
        document.getElementById('update-client-email').value = client.email || '';
        document.getElementById('update-client-phone').value = client.phone || '';
        document.getElementById('update-client-address').value = client.address || '';
        document.getElementById('update-property-value').value = client.propertyValue || '';
        document.getElementById('update-property-type').value = client.propertyType || '';
        document.getElementById('update-property-age').value = client.propertyAge || '';
        document.getElementById('update-claims-history').value = client.claimsHistory || '';
        
        // Check safety features
        const safetyFeatures = client.safetyFeatures || [];
        document.getElementById('update-security').checked = safetyFeatures.includes('security-system');
        document.getElementById('update-fire').checked = safetyFeatures.includes('fire-alarm');
        document.getElementById('update-sprinklers').checked = safetyFeatures.includes('sprinklers');
        document.getElementById('update-storm').checked = safetyFeatures.includes('storm-resistant');
        
        // Show form
        if (updateForm) updateForm.style.display = 'block';
        if (clientInfo) {
            clientInfo.style.display = 'block';
            document.getElementById('client-details').innerHTML = `
                <p><strong>Email:</strong> ${client.email}</p>
                <p><strong>Phone:</strong> ${client.phone}</p>
                <p><strong>Property Value:</strong> $${parseInt(client.propertyValue || '0').toLocaleString()}</p>
                <p><strong>Property Type:</strong> ${client.propertyType}</p>
                <p><strong>Claims History:</strong> ${client.claimsHistory}</p>
            `;
        }
    }
}

function loadClientSelects() {
    const selects = ['current-client-select', 'coverage-client-select'];
    
    selects.forEach(selectId => {
        const select = document.getElementById(selectId);
        if (select) {
            // Clear existing options except first
            while (select.children.length > 1) {
                select.removeChild(select.lastChild);
            }
            
            // Add client options
            currentClients.forEach(client => {
                const option = document.createElement('option');
                option.value = client.name;
                option.textContent = client.name;
                select.appendChild(option);
            });
        }
    });
}

function loadClients() {
    try {
        const saved = localStorage.getItem('lumia-clients');
        if (saved) {
            currentClients = JSON.parse(saved);
        }
    } catch (error) {
        console.error('Error loading clients:', error);
        currentClients = [];
    }
}

function saveClients() {
    try {
        localStorage.setItem('lumia-clients', JSON.stringify(currentClients));
    } catch (error) {
        console.error('Error saving clients:', error);
        showModal('Error', 'Failed to save data. Please check your browser storage.');
    }
}

// Asset Calculator Functions
function handleAssetCalculation(e) {
    e.preventDefault();
    
    try {
        const primaryResidence = parseFloat(document.getElementById('primary-residence').value) || 0;
        const additionalProperties = parseFloat(document.getElementById('additional-properties').value) || 0;
        const vehicleValue = parseFloat(document.getElementById('vehicle-value').value) || 0;
        const jewelryValue = parseFloat(document.getElementById('jewelry-value').value) || 0;
        const electronicsValue = parseFloat(document.getElementById('electronics-value').value) || 0;
        const otherProperty = parseFloat(document.getElementById('other-property').value) || 0;
        
        const realEstateTotal = primaryResidence + additionalProperties;
        const personalPropertyTotal = vehicleValue + jewelryValue + electronicsValue + otherProperty;
        const totalAssets = realEstateTotal + personalPropertyTotal;
        
        // Display results
        document.getElementById('real-estate-total').textContent = `$${realEstateTotal.toLocaleString()}`;
        document.getElementById('personal-property-total').textContent = `$${personalPropertyTotal.toLocaleString()}`;
        document.getElementById('total-assets').textContent = `$${totalAssets.toLocaleString()}`;
        
        document.getElementById('asset-results').style.display = 'block';
        
    } catch (error) {
        console.error('Error calculating assets:', error);
        showModal('Error', 'Failed to calculate assets. Please check your inputs.');
    }
}

// Liability Assessment Functions
function handleLiabilityAssessment(e) {
    e.preventDefault();
    
    try {
        const propertyType = document.getElementById('liability-property-type').value;
        const claimsHistory = document.getElementById('liability-claims-history').value;
        const propertyAge = document.getElementById('liability-property-age').value;
        const safetyScore = parseInt(document.getElementById('safety-score').value);
        
        if (!propertyType || !claimsHistory || !propertyAge) {
            showModal('Error', 'Please fill in all required fields.');
            return;
        }
        
        // Calculate risk level
        let riskScore = 0;
        let riskFactors = [];
        
        // Property type scoring
        switch(propertyType) {
            case 'low': riskScore += 1; break;
            case 'medium': riskScore += 3; break;
            case 'high': riskScore += 5; break;
        }
        
        // Claims history scoring
        switch(claimsHistory) {
            case 'none': riskScore += 1; break;
            case 'low': riskScore += 3; break;
            case 'medium': riskScore += 4; break;
            case 'high': riskScore += 6; break;
        }
        
        // Property age scoring
        switch(propertyAge) {
            case 'new': riskScore += 1; break;
            case 'modern': riskScore += 2; break;
            case 'mature': riskScore += 3; break;
            case 'old': riskScore += 5; break;
        }
        
        // Safety score (inverse - lower safety = higher risk)
        riskScore += (10 - safetyScore) * 0.5;
        
        // Determine risk level
        let riskLevel, riskDescription, recommendedCoverage;
        
        if (riskScore <= 5) {
            riskLevel = 'Low Risk';
            riskDescription = 'Low liability exposure with minimal risk factors.';
            recommendedCoverage = '$500,000';
        } else if (riskScore <= 10) {
            riskLevel = 'Medium Risk';
            riskDescription = 'Moderate liability exposure with some risk factors to consider.';
            recommendedCoverage = '$1,000,000';
        } else {
            riskLevel = 'High Risk';
            riskDescription = 'High liability exposure requiring comprehensive coverage.';
            recommendedCoverage = '$2,000,000+';
        }
        
        // Generate risk factors
        if (propertyType === 'high') riskFactors.push('Commercial property with higher exposure');
        if (claimsHistory === 'high') riskFactors.push('Frequent claims history');
        if (propertyAge === 'old') riskFactors.push('Older property with maintenance issues');
        if (safetyScore < 6) riskFactors.push('Limited safety features');
        
        // Display results
        document.getElementById('risk-level').textContent = `Risk Level: ${riskLevel}`;
        document.getElementById('risk-description').textContent = riskDescription;
        document.getElementById('recommended-coverage-amount').textContent = recommendedCoverage;
        
        // Display risk factors
        const riskFactorsList = document.getElementById('risk-factors-list');
        riskFactorsList.innerHTML = '';
        riskFactors.forEach(factor => {
            const li = document.createElement('li');
            li.textContent = factor;
            riskFactorsList.appendChild(li);
        });
        
        if (riskFactors.length === 0) {
            const li = document.createElement('li');
            li.textContent = 'No significant risk factors identified';
            riskFactorsList.appendChild(li);
        }
        
        document.getElementById('liability-results').style.display = 'block';
        
    } catch (error) {
        console.error('Error assessing liability:', error);
        showModal('Error', 'Failed to assess liability. Please check your inputs.');
    }
}

// Coverage Recommendations Functions
function handleCoverageRecommendations(e) {
    e.preventDefault();
    
    try {
        const clientName = document.getElementById('coverage-client-select').value;
        if (!clientName) {
            showModal('Error', 'Please select a client.');
            return;
        }
        
        const client = currentClients.find(c => c.name === clientName);
        if (!client) {
            showModal('Error', 'Client not found.');
            return;
        }
        
        // Generate recommendations based on client data
        const recommendations = generateCoverageRecommendations(client);
        
        // Display recommendations
        document.getElementById('property-coverage').innerHTML = recommendations.property;
        document.getElementById('liability-coverage').innerHTML = recommendations.liability;
        document.getElementById('additional-coverage').innerHTML = recommendations.additional;
        document.getElementById('estimated-premium').textContent = recommendations.premium;
        
        document.getElementById('coverage-results').style.display = 'block';
        
    } catch (error) {
        console.error('Error generating recommendations:', error);
        showModal('Error', 'Failed to generate coverage recommendations.');
    }
}

function generateCoverageRecommendations(client) {
    const propertyValue = parseInt(client.propertyValue) || 0;
    const propertyType = client.propertyType || 'single-family';
    const claimsHistory = client.claimsHistory || 'none';
    const safetyFeatures = client.safetyFeatures || [];
    
    // Property Coverage
    let propertyCoverage = `
        <p><strong>Dwelling Coverage:</strong> $${(propertyValue * 1.25).toLocaleString()}</p>
        <p><strong>Personal Property:</strong> $${(propertyValue * 0.6).toLocaleString()}</p>
        <p><strong>Loss of Use:</strong> $${(propertyValue * 0.2).toLocaleString()}</p>
    `;
    
    // Liability Coverage based on risk
    let liabilityCoverage = '';
    let premium = 1200; // Base premium
    
    if (claimsHistory === 'none') {
        liabilityCoverage = '<p><strong>Personal Liability:</strong> $1,000,000</p><p><strong>Medical Payments:</strong> $10,000</p>';
        premium += 200;
    } else if (claimsHistory === '1-2') {
        liabilityCoverage = '<p><strong>Personal Liability:</strong> $1,500,000</p><p><strong>Medical Payments:</strong> $25,000</p>';
        premium += 400;
    } else {
        liabilityCoverage = '<p><strong>Personal Liability:</strong> $2,000,000</p><p><strong>Medical Payments:</strong> $50,000</p>';
        premium += 600;
    }
    
    // Additional Coverage
    let additionalCoverage = '';
    if (safetyFeatures.includes('security-system')) {
        additionalCoverage += '<p><strong>Identity Theft Protection:</strong> $25,000</p>';
        premium -= 50;
    }
    if (safetyFeatures.includes('fire-alarm')) {
        additionalCoverage += '<p><strong>Water Backup:</strong> $10,000</p>';
        premium -= 25;
    }
    
    additionalCoverage += '<p><strong>Equipment Breakdown:</strong> $50,000</p>';
    additionalCoverage += '<p><strong>Cyber Protection:</strong> $15,000</p>';
    
    if (propertyType === 'commercial') {
        additionalCoverage += '<p><strong>Business Property:</strong> $100,000</p>';
        premium += 300;
    }
    
    return {
        property: propertyCoverage,
        liability: liabilityCoverage,
        additional: additionalCoverage,
        premium: `$${premium.toLocaleString()}`
    };
}

// Dashboard Functions
function updateDashboard() {
    const totalClients = currentClients.length;
    const totalValue = currentClients.reduce((sum, client) => {
        return sum + (parseInt(client.propertyValue) || 0);
    }, 0);
    
    const highRiskClients = currentClients.filter(client => {
        const claims = client.claimsHistory || 'none';
        const age = parseInt(client.propertyAge) || 0;
        return claims === 'more' || age > 30;
    }).length;
    
    // Update stats
    document.getElementById('total-clients').textContent = totalClients;
    document.getElementById('total-value').textContent = `$${totalValue.toLocaleString()}`;
    document.getElementById('high-risk-count').textContent = highRiskClients;
    
    // Update client grid
    const clientsGrid = document.getElementById('clients-grid');
    if (clientsGrid) {
        clientsGrid.innerHTML = '';
        
        if (currentClients.length === 0) {
            clientsGrid.innerHTML = '<p class="no-clients">No clients added yet. Create your first client to get started.</p>';
        } else {
            currentClients.forEach(client => {
                const clientCard = createClientCard(client);
                clientsGrid.appendChild(clientCard);
            });
        }
    }
}

function createClientCard(client) {
    const card = document.createElement('div');
    card.className = 'client-card';
    
    const claimsColor = client.claimsHistory === 'none' ? 'green' : 
                       client.claimsHistory === '1-2' ? 'orange' : 'red';
    
    card.innerHTML = `
        <h4>${client.name}</h4>
        <div class="client-details">
            <p><strong>Property:</strong> $${parseInt(client.propertyValue || '0').toLocaleString()}</p>
            <p><strong>Type:</strong> ${client.propertyType}</p>
            <p><strong>Claims:</strong> <span class="claims-${claimsColor}">${client.claimsHistory}</span></p>
            <p class="client-date">Added: ${new Date(client.createdAt).toLocaleDateString()}</p>
        </div>
        <div class="client-actions">
            <button class="btn btn-small" onclick="editClient('${client.name}')">Edit</button>
        </div>
    `;
    
    return card;
}

function editClient(clientName) {
    const client = currentClients.find(c => c.name === clientName);
    if (client) {
        showPage('current-client');
        setTimeout(() => {
            document.getElementById('current-client-select').value = clientName;
            handleClientSelect({ target: { value: clientName } });
        }, 100);
    }
}

// Utility Functions
function getCheckedValues(formId, checkboxClass) {
    const form = document.getElementById(formId);
    if (!form) return [];
    
    const checkboxes = form.querySelectorAll(`.${checkboxClass}:checked`);
    return Array.from(checkboxes).map(cb => cb.value);
}

function resetForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.reset();
    }
}

function handleCoverageClientSelect(e) {
    // This can be used for additional functionality when a client is selected for coverage recommendations
}

// Export functions for global access
window.showPage = showPage;
window.resetForm = resetForm;