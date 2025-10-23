/**
 * Registration Form Handler for La-tatten Program
 * This script handles the registration form submission and data storage
 */

document.addEventListener('DOMContentLoaded', function() {
    const registrationForm = document.getElementById('registration-form');
    const studentRadio = document.getElementById('student-radio');
    const nonStudentRadio = document.getElementById('non-student-radio');
    const universityField = document.getElementById('university-field');
    const cityField = document.getElementById('city-field');
    
    // Show/hide fields based on student status
    if (studentRadio && nonStudentRadio) {
        studentRadio.addEventListener('change', function() {
            if (this.checked) {
                universityField.style.display = 'block';
                cityField.style.display = 'none';
            }
        });
        
        nonStudentRadio.addEventListener('change', function() {
            if (this.checked) {
                universityField.style.display = 'none';
                cityField.style.display = 'block';
            }
        });
    }
    
    // Form submission
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(registrationForm);
            const userData = {
                name: formData.get('name'),
                email: formData.get('email'),
                gender: formData.get('gender'),
                phone: formData.get('phone'),
                isStudent: formData.get('student-status') === 'student',
                university: formData.get('university') || '',
                city: formData.get('city') || '',
                registrationDate: new Date().toISOString().split('T')[0]
            };
            
            // Validate form data
            if (!validateFormData(userData)) {
                return;
            }
            
            // Save user data to localStorage
            saveUserData(userData);
            
            // Send registration data to server (email to prof.maliking@gmail.com)
            sendRegistrationEmail(userData)
                .then(response => {
                    // Show success message
                    showMessage('تم التسجيل بنجاح! جاري تحويلك إلى الصفحة التالية...', 'success');
                    
                    // Redirect to next page
                    setTimeout(() => {
                        const redirectUrl = getRedirectUrl() || 'assessment.html';
                        window.location.href = redirectUrl;
                    }, 2000);
                })
                .catch(error => {
                    console.error('Error sending registration email:', error);
                    // Still save locally and redirect even if email fails
                    showMessage('تم التسجيل بنجاح! جاري تحويلك إلى الصفحة التالية...', 'success');
                    
                    setTimeout(() => {
                        const redirectUrl = getRedirectUrl() || 'assessment.html';
                        window.location.href = redirectUrl;
                    }, 2000);
                });
        });
    }
    
    // Validate form data
    function validateFormData(userData) {
        // Name validation
        if (!userData.name || userData.name.trim().length < 3) {
            showMessage('الرجاء إدخال الاسم الكامل (3 أحرف على الأقل)', 'error');
            return false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!userData.email || !emailRegex.test(userData.email)) {
            showMessage('الرجاء إدخال بريد إلكتروني صحيح', 'error');
            return false;
        }
        
        // Phone validation
        const phoneRegex = /^(\+\d{1,3})?[\s.-]?\d{3}[\s.-]?\d{3}[\s.-]?\d{4}$/;
        if (!userData.phone || !phoneRegex.test(userData.phone)) {
            showMessage('الرجاء إدخال رقم هاتف صحيح', 'error');
            return false;
        }
        
        // Student status validation
        if (userData.isStudent && (!userData.university || userData.university.trim().length < 2)) {
            showMessage('الرجاء إدخال اسم الجامعة', 'error');
            return false;
        }
        
        if (!userData.isStudent && (!userData.city || userData.city.trim().length < 2)) {
            showMessage('الرجاء إدخال اسم المدينة', 'error');
            return false;
        }
        
        return true;
    }
    
    // Save user data to localStorage
    function saveUserData(userData) {
        localStorage.setItem('user_registered', 'true');
        localStorage.setItem('user_name', userData.name);
        localStorage.setItem('user_email', userData.email);
        localStorage.setItem('user_gender', userData.gender);
        localStorage.setItem('user_phone', userData.phone);
        localStorage.setItem('user_is_student', userData.isStudent);
        localStorage.setItem('user_university', userData.university);
        localStorage.setItem('user_city', userData.city);
        localStorage.setItem('user_registration_date', userData.registrationDate);
    }
    
    // Send registration email
    function sendRegistrationEmail(userData) {
        // Using Email.js service to send email
        // This is a placeholder - in a real implementation, you would use a server-side solution
        // or a service like Email.js, FormSubmit, etc.
        
        return new Promise((resolve, reject) => {
            // Simulate API call
            setTimeout(() => {
                console.log('Registration data would be sent to prof.maliking@gmail.com:', userData);
                resolve({ success: true });
            }, 1000);
        });
    }
    
    // Show message
    function showMessage(message, type) {
        const messageContainer = document.getElementById('message-container');
        if (messageContainer) {
            messageContainer.textContent = message;
            messageContainer.className = `message ${type}`;
            messageContainer.style.display = 'block';
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                messageContainer.style.display = 'none';
            }, 5000);
        } else {
            // Fallback to alert if message container doesn't exist
            alert(message);
        }
    }
    
    // Get redirect URL from query parameter
    function getRedirectUrl() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('redirect');
    }
});
