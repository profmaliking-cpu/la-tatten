/**
 * Email Service for La-tatten Registration System
 * Handles sending registration data to administrator email
 */

class EmailService {
    /**
     * Send registration data to administrator email
     * @param {Object} userData - User registration data
     * @returns {Promise<boolean>} - Success status
     */
    static async sendRegistrationEmail(userData) {
        try {
            // In a production environment, this would be a server-side API call
            // For this demo, we'll simulate the email sending process
            
            console.log('Sending registration data to prof.maliking@gmail.com');
            console.log('User data:', userData);
            
            // Format email content
            const emailContent = this.formatEmailContent(userData);
            
            // Log the formatted content for demonstration
            console.log('Formatted email content:', emailContent);
            
            // In a real implementation, this would make an API call to a server endpoint
            // that would handle the actual email sending using a service like SendGrid, Mailgun, etc.
            
            // For now, we'll store the data in localStorage to demonstrate the flow
            const emailLog = JSON.parse(localStorage.getItem('emailLog') || '[]');
            emailLog.push({
                timestamp: new Date().toISOString(),
                recipient: 'prof.maliking@gmail.com',
                subject: 'تسجيل جديد في برنامج La-tatten للإقلاع عن التدخين',
                content: emailContent,
                userData: userData
            });
            localStorage.setItem('emailLog', JSON.stringify(emailLog));
            
            return true;
        } catch (error) {
            console.error('Error sending registration email:', error);
            return false;
        }
    }
    
    /**
     * Format email content with user data
     * @param {Object} userData - User registration data
     * @returns {string} - Formatted email content
     */
    static formatEmailContent(userData) {
        const statusText = userData.status === 'student' ? 'طالب' : 'غير طالب';
        const locationText = userData.status === 'student' 
            ? `الجامعة: ${userData.university || 'غير محدد'}` 
            : `المدينة: ${userData.city || 'غير محدد'}`;
        
        const genderText = userData.gender === 'male' ? 'ذكر' : 'أنثى';
        
        let smokingStatusText = 'غير محدد';
        switch(userData.smokingStatus) {
            case 'current':
                smokingStatusText = 'مدخن حالي';
                break;
            case 'former':
                smokingStatusText = 'مدخن سابق';
                break;
            case 'never':
                smokingStatusText = 'لم يدخن أبداً';
                break;
        }
        
        let educationText = 'غير محدد';
        switch(userData.education) {
            case 'high-school':
                educationText = 'ثانوي';
                break;
            case 'bachelor':
                educationText = 'بكالوريوس';
                break;
            case 'master':
                educationText = 'ماجستير';
                break;
            case 'phd':
                educationText = 'دكتوراه';
                break;
            case 'other':
                educationText = 'أخرى';
                break;
        }
        
        return `
تسجيل جديد في برنامج La-tatten للإقلاع عن التدخين

معلومات المستخدم:
------------------
الاسم الكامل: ${userData.fullName}
البريد الإلكتروني: ${userData.email}
رقم الهاتف: ${userData.phone}
الجنس: ${genderText}
العمر: ${userData.age}
الحالة: ${statusText}
${locationText}
المستوى التعليمي: ${educationText}
حالة التدخين: ${smokingStatusText}

تاريخ التسجيل: ${new Date().toLocaleString('ar-SA')}
        `;
    }
}

// Make the service available globally
window.EmailService = EmailService;
