// Lead Form Interactive Submission Handling
document.addEventListener('DOMContentLoaded', () => {
    const leadForm = document.getElementById('lead-form');
    
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Extract input telemetry data
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            
            // Client-side UI interaction simulation
            const formBlock = document.querySelector('.booking-form-block');
            formBlock.innerHTML = `
                <div style="text-align: center; padding: 40px 20px;">
                    <svg style="width: 64px; height: 64px; color: #c3a475; margin-bottom: 20px;" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <h3 style="font-family: 'Cormorant Garamond', serif; font-size: 28px; margin-bottom: 12px;">Дякуємо, ${name}!</h3>
                    <p style="font-size: 14px; color: #555c66; line-height: 1.6;">Вашу заявку на напрямок "${service}" успішно зареєстровано. Адміністратор Марина зателефонує вам на номер ${phone} протягом 15 хвилин.</p>
                </div>
            `;
        });
    }
    
    // Smooth scrolling header scroll effect active tracking
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
        } else {
            header.style.padding = '15px 0';
            header.style.boxShadow = 'none';
        }
    });
});
