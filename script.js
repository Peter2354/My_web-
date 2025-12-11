      document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const usernameError = document.getElementById('usernameError');
    const passwordError = document.getElementById('passwordError');
    const formMessage = document.getElementById('formMessage');
    const loginButton = document.getElementById('loginButton');

    // Valid credentials (in a real app, this would be handled by a server)
    const validCredentials = {
        username: 'student2024',
        password: 'CrestHill@2024'
    };

    // Validation functions
    function validateUsername(username) {
        if (!username) {
            return 'Username is required';
        }
        if (username.length < 3) {
            return 'Username must be at least 3 characters long';
        }
        if (!/^[a-zA-Z0-9_]+$/.test(username)) {
            return 'Username can only contain letters, numbers, and underscores';
        }
        return '';
    }

    function validatePassword(password) {
        if (!password) {
            return 'Password is required';
        }
        if (password.length < 6) {
            return 'Password must be at least 6 characters long';
        }
        return '';
    }

    // Real-time validation
    usernameInput.addEventListener('blur', function() {
        const error = validateUsername(usernameInput.value);
        usernameError.textContent = error;
        usernameInput.style.borderColor = error ? '#e74c3c' : '#27ae60';
    });

    passwordInput.addEventListener('blur', function() {
        const error = validatePassword(passwordInput.value);
        passwordError.textContent = error;
        passwordInput.style.borderColor = error ? '#e74c3c' : '#27ae60';
    });

    // Clear errors on focus
    usernameInput.addEventListener('focus', function() {
        usernameError.textContent = '';
        usernameInput.style.borderColor = '#ddd';
    });

    passwordInput.addEventListener('focus', function() {
        passwordError.textContent = '';
        passwordInput.style.borderColor = '#ddd';
    });

    // Form submission
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Clear previous messages
        formMessage.textContent = '';
        formMessage.className = 'message';

        // Validate inputs
        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        const usernameValidation = validateUsername(username);
        const passwordValidation = validatePassword(password);

        if (usernameValidation) {
            usernameError.textContent = usernameValidation;
            usernameInput.style.borderColor = '#e74c3c';
            usernameInput.focus();
            return;
        }

        if (passwordValidation) {
            passwordError.textContent = passwordValidation;
            passwordInput.style.borderColor = '#e74c3c';
            passwordInput.focus();
            return;
        }

        // Check credentials
        if (username === validCredentials.username && password === validCredentials.password) {
            // Successful login
            formMessage.textContent = 'Login successful! Redirecting...';
            formMessage.className = 'message success';
            
            // Simulate API call delay
            setTimeout(() => {
                window.location.href = 'profile.html';
            }, 1500);
        } else {
            // Failed login
            formMessage.textContent = 'Invalid username or password. Please try again.';
            formMessage.className = 'message error';
            
            // Clear password field
            passwordInput.value = '';
            passwordInput.focus();
        }
    });

    // Header login button
    loginButton.addEventListener('click', function() {
        usernameInput.focus();
    });

    // Demo credentials helper (remove in production)
    console.log('Demo Credentials:');
    console.log('Username: student2024');
    console.log('Password: CrestHill@2024');
});

    

    //registration.js content here

   document.addEventListener('DOMContentLoaded', function() {
    // Sample data for subjects
    const subjects = [
        { 
            code: 'DBIT 1302', 
            name: 'Computer Networks', 
            year: 1, 
            semester: 1, 
            status: 'registered', 
            lecturer: 'Dr. Smith',
            credits: 3, 
            type: 'core' 
        },
        { 
            code: 'DBIT 1301', 
            name: 'Data Structures and Algorithms', 
            year: 1, 
            semester: 1, 
            status: 'registered', 
            lecturer: 'Prof. Johnson',
            credits: 3, 
            type: 'core' 
        },
        { 
            code: 'DBIT 1304', 
            name: 'IS Project', 
            year: 1, 
            semester: 2, 
            status: 'registered', 
            lecturer: 'Dr. Williams',
            credits: 3, 
            type: 'core' 
        },
        { 
            code: 'DBIT 1306', 
            name: 'Marketing and Entrepreneurship Skill', 
            year: 1, 
            semester: 2, 
            status: 'registered', 
            lecturer: 'Prof. Brown',
            credits: 3, 
            type: 'elective' 
        },
        { 
            code: 'DBIT 1303', 
            name: 'Software Engineering', 
            year: 1, 
            semester: 1, 
            status: 'available', 
            lecturer: 'Dr. Davis',
            credits: 3, 
            type: 'core' 
        },
        { 
            code: 'DBIT 1305', 
            name: 'Web Application Development', 
            year: 1, 
            semester: 2, 
            status: 'available', 
            lecturer: 'Prof. Miller',
            credits: 3, 
            type: 'core' 
        }
    ];

    const subjectsBody = document.getElementById('subjects-body');
    const selectAllCheckbox = document.getElementById('select-all');
    const viewRegisteredBtn = document.getElementById('view-registered');
    const viewAvailableBtn = document.getElementById('view-available');
    const registerBtn = document.getElementById('register-btn');
    const dropBtn = document.getElementById('drop-btn');
    const submitBtn = document.getElementById('submit-registration');
    const tableTitle = document.getElementById('table-title');
    const registeredCount = document.getElementById('registered-count');

    let currentView = 'registered';

    // Initialize the subjects table
    function renderSubjects() {
        subjectsBody.innerHTML = '';
        
        const filteredSubjects = subjects.filter(subject => 
            currentView === 'registered' ? subject.status === 'registered' : subject.status === 'available'
        );
        
        filteredSubjects.forEach(subject => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><input type="checkbox" class="subject-checkbox" data-code="${subject.code}"></td>
                <td>${subject.code}</td>
                <td>${subject.name}</td>
                <td>${subject.year}</td>
                <td>${subject.semester}</td>
                <td><span class="subject-status ${subject.status === 'registered' ? 'status-registered' : 'status-available'}">${subject.status === 'registered' ? 'Registered' : 'Available'}</span></td>
                <td>${subject.lecturer}</td>
            `;
            subjectsBody.appendChild(row);
        });
        
        updateRegisteredCount();
    }

    // Update registered count
    function updateRegisteredCount() {
        const registeredSubjects = subjects.filter(subject => subject.status === 'registered');
        registeredCount.textContent = registeredSubjects.length;
    }

    // Toggle view between registered and available subjects
    viewRegisteredBtn.addEventListener('click', function() {
        currentView = 'registered';
        viewRegisteredBtn.classList.add('active');
        viewAvailableBtn.classList.remove('active');
        tableTitle.textContent = 'Registered Subjects';
        renderSubjects();
    });

    viewAvailableBtn.addEventListener('click', function() {
        currentView = 'available';
        viewAvailableBtn.classList.add('active');
        viewRegisteredBtn.classList.remove('active');
        tableTitle.textContent = 'Available Subjects';
        renderSubjects();
    });

    // Register selected subjects
    registerBtn.addEventListener('click', function() {
        const checkboxes = document.querySelectorAll('.subject-checkbox:checked');
        if (checkboxes.length === 0) {
            alert('Please select at least one subject to register.');
            return;
        }
        
        checkboxes.forEach(checkbox => {
            const subjectCode = checkbox.getAttribute('data-code');
            const subject = subjects.find(s => s.code === subjectCode);
            if (subject && subject.status === 'available') {
                subject.status = 'registered';
            }
        });
        
        renderSubjects();
        alert('Selected subjects have been registered successfully!');
    });

    // Drop selected subjects
    dropBtn.addEventListener('click', function() {
        const checkboxes = document.querySelectorAll('.subject-checkbox:checked');
        if (checkboxes.length === 0) {
            alert('Please select at least one subject to drop.');
            return;
        }
        
        if (confirm('Are you sure you want to drop the selected subjects?')) {
            checkboxes.forEach(checkbox => {
                const subjectCode = checkbox.getAttribute('data-code');
                const subject = subjects.find(s => s.code === subjectCode);
                if (subject && subject.status === 'registered') {
                    subject.status = 'available';
                }
            });
            
            renderSubjects();
            alert('Selected subjects have been dropped successfully!');
        }
    });

    // Submit registration
    submitBtn.addEventListener('click', function() {
        const registeredSubjects = subjects.filter(subject => subject.status === 'registered');
        if (registeredSubjects.length === 0) {
            alert('Please register at least one subject before submitting.');
            return;
        }
        
        alert('Your registration has been submitted successfully!');
    });

    // Select all checkbox
    selectAllCheckbox.addEventListener('change', function() {
        const checkboxes = document.querySelectorAll('.subject-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = selectAllCheckbox.checked;
        });
    });

    // Initialize the page
    renderSubjects();
});